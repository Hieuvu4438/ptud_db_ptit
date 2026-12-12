import type { RawQuestion } from '../../types/quiz';

export const SRC_TEAM_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-TEAM-01',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Git', 'Git Workflow'],
    question:
      'Điểm khác biệt cơ bản nhất giữa Git và GitHub trong quy trình làm việc nhóm phát triển phần mềm là gì?',
    options: [
      'GitHub là hệ thống quản lý phiên bản chạy cục bộ, còn Git là dịch vụ web dùng để lưu trữ kho mã nguồn.',
      'Git là hệ thống quản lý phiên bản phân tán theo dõi thay đổi mã nguồn, còn GitHub là nền tảng lưu trữ kho Git và hỗ trợ cộng tác trực tuyến.',
      'Git và GitHub là hai tên gọi khác nhau của cùng một phần mềm dòng lệnh cài sẵn trên hệ điều hành.',
      'Git chỉ hỗ trợ máy tính macOS khi lập trình iOS, còn GitHub là hệ thống quản lý phiên bản dành riêng cho Windows.',
    ],
    correctIndex: 1,
    explanation:
      'Git là hệ thống quản lý phiên bản phân tán (DVCS) cài trên máy lập trình viên để theo dõi lịch sử thay đổi, tạo nhánh và hợp nhất mã nguồn ngay cả khi ngoại tuyến. GitHub là dịch vụ lưu trữ kho Git trên đám mây, bổ sung các tính năng cộng tác như Pull Request, Issues và Actions. Việc đảo ngược vai trò hai công cụ, xem chúng là một, hoặc giới hạn theo hệ điều hành đều sai.',
    theory:
      'Git là phần mềm quản lý phiên bản mã nguồn phân tán; GitHub là nền tảng lưu trữ từ xa (hosting platform) cho các kho Git và hỗ trợ cộng tác nhóm.',
    examTip:
      'Phân biệt dứt khoát: Git = công cụ quản lý phiên bản (VCS); GitHub/GitLab/Bitbucket = dịch vụ lưu trữ kho Git và cộng tác.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/introduction-to-git-and-github/',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is the difference between Git and GitHub?',
    },
  },
  {
    id: 'SRC-TEAM-02',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Git', 'Commit'],
    question:
      'Trong vòng đời quản lý tệp của Git, một tệp ở trạng thái "Modified" (đã chỉnh sửa) có ý nghĩa chính xác là gì?',
    options: [
      'Một kho lưu trữ cục bộ mới vừa được khởi tạo nhưng chưa có bất kỳ tệp mã nguồn nào bên trong.',
      'Tệp đã được lưu thành Commit hoàn chỉnh trong kho cục bộ và đang chờ đẩy lên máy chủ từ xa.',
      'Tệp đã được đưa vào vùng chờ Staging Area và sẵn sàng đóng gói ngay lập tức không cần chạy git add.',
      'Tệp đã có thay đổi nội dung trong thư mục làm việc nhưng các thay đổi đó chưa được đánh dấu để lưu vào Commit.',
    ],
    correctIndex: 3,
    explanation:
      'Git quản lý tệp được theo dõi qua ba trạng thái chính: Modified (đã sửa trong Working Directory nhưng chưa stage/commit), Staged (đã chạy git add để chuẩn bị cho bản chụp kế tiếp) và Committed (đã lưu an toàn vào cơ sở dữ liệu lịch sử cục bộ). Do đó, trạng thái Modified chưa nằm trong Staging Area và cũng chưa được lưu vào Local Repository.',
    theory:
      'Trạng thái Modified biểu thị tệp đã được chỉnh sửa so với bản chụp gần nhất nhưng chưa được đưa vào vùng chuẩn bị (Staging Area) hay ghi vào lịch sử Commit cục bộ.',
    examTip:
      'Ba trạng thái chuẩn của tệp đã tracked trong Git: Modified (mới sửa) -> Staged (đã git add) -> Committed (đã git commit).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/git-and-github-for-beginners/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Git, what is a modified state?',
    },
  },
  {
    id: 'SRC-TEAM-03',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Branch', 'Git'],
    question:
      'Trên dòng lệnh Git, câu lệnh nào dùng để tạo một nhánh mới có tên feature-login đồng thời chuyển ngay sang làm việc trên nhánh đó?',
    options: [
      'git checkout -b feature-login',
      'git create -b feature-login',
      'git branch feature-login',
      'git change -b feature-login',
    ],
    correctIndex: 0,
    explanation:
      'Lệnh git checkout -b feature-login (hoặc cú pháp mới hơn git switch -c feature-login) thực hiện gộp hai bước: tạo nhánh mới tại Commit hiện tại và chuyển con trỏ HEAD sang nhánh đó. Lệnh git branch feature-login chỉ tạo nhánh mà vẫn giữ bạn ở nhánh cũ, còn git create và git change không phải lệnh hợp lệ của Git.',
    theory:
      'Cờ -b đi kèm git checkout (tương đương git switch -c từ Git 2.23) cho phép tạo nhánh mới và chuyển ngữ cảnh làm việc sang nhánh đó chỉ trong một lệnh.',
    examTip:
      'Phân biệt: git branch <tên> chỉ tạo nhánh (chưa chuyển); git checkout -b <tên> hoặc git switch -c <tên> vừa tạo vừa chuyển.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/git-and-github-for-beginners/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Git, how do you create a new branch and switch to it?',
    },
  },
  {
    id: 'SRC-TEAM-04',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Commit', 'Git'],
    question:
      'Trong Git, câu lệnh nào giúp liệt kê lịch sử các Commit của kho lưu trữ cục bộ theo thứ tự thời gian đảo ngược (mới nhất hiển thị trước)?',
    options: [
      'git ls',
      'git commits',
      'git log',
      'git status',
    ],
    correctIndex: 2,
    explanation:
      'Lệnh git log truy xuất danh sách các Commit từ HEAD lùi về trước theo thứ tự thời gian đảo ngược kèm mã băm, tác giả, thời gian và thông điệp Commit (có thể kết hợp --oneline hoặc -p để xem gọn hoặc kèm chi tiết thay đổi). Lệnh git status chỉ kiểm tra trạng thái thư mục làm việc hiện tại, còn git ls và git commits không tồn tại trong Git.',
    theory:
      'git log hiển thị lịch sử Commit theo chiều ngược thời gian từ đỉnh nhánh hiện tại, hỗ trợ nhiều cờ định dạng như --oneline, --graph và -p.',
    examTip:
      'Xem trạng thái file chưa commit dùng git status; xem danh sách lịch sử Commit đã lưu dùng git log.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/what-is-git-learn-git-version-control/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Git, how can you list all the commits in a local repository in reverse chronological order?',
    },
  },
  {
    id: 'SRC-TEAM-05',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Branch', 'Merge'],
    question:
      'Trong Git, câu lệnh cơ bản nào được sử dụng để tích hợp các thay đổi từ một nhánh khác vào nhánh hiện đang làm việc?',
    options: [
      'git clone',
      'git branch',
      'git merge',
      'git init',
    ],
    correctIndex: 2,
    explanation:
      'Lệnh git merge <branch-name> lấy toàn bộ chuỗi thay đổi từ nhánh chỉ định và hợp nhất vào nhánh đích hiện đang được trỏ bởi HEAD. Lệnh git clone dùng để tải bản sao một kho từ xa về máy, git branch dùng để liệt kê/tạo/xóa nhánh, còn git init dùng để khởi tạo một kho Git trống mới.',
    theory:
      'git merge là thao tác tiêu chuẩn để hợp nhất lịch sử phát triển của một nhánh nguồn vào nhánh hiện tại mà vẫn bảo toàn lịch sử phân nhánh.',
    examTip:
      'Trước khi chạy git merge <nhánh-nguồn>, luôn kiểm tra bằng git status hoặc git branch để chắc chắn bạn đang đứng đúng trên nhánh đích.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/git-and-github-for-beginners/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Git, how do you integrate changes from one branch to another?',
    },
  },
  {
    id: 'SRC-TEAM-06',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['CI/CD', 'Git'],
    question:
      'Trong quy trình tích hợp liên tục (Continuous Integration), vai trò cốt lõi của kho lưu trữ (Repository) là gì?',
    options: [
      'Lưu trữ tập trung và quản lý phiên bản mã nguồn, làm nguồn chân lý duy nhất để kích hoạt các bước kiểm chứng tự động.',
      'Trực tiếp giám sát hiệu năng CPU và bộ nhớ RAM của điện thoại người dùng sau khi ứng dụng phát hành.',
      'Tự động cấp phát phần cứng máy chủ vật lý tại trung tâm dữ liệu mỗi khi ứng dụng có thêm người dùng mới.',
      'Thay thế hoàn toàn trình biên dịch Gradle và Xcode để chạy thẳng mã nguồn chưa biên dịch lên cửa hàng ứng dụng.',
    ],
    correctIndex: 0,
    explanation:
      'Trong CI/CD, Repository (thường dùng Git) đóng vai trò trung tâm lưu trữ và kiểm soát phiên bản mã nguồn của toàn đội. Mọi thay đổi được đẩy lên hoặc tạo Pull Request trên Repository đều trở thành sự kiện kích hoạt chuỗi biên dịch và kiểm thử tự động. Giám sát ứng dụng production, cấp phát phần cứng vật lý hay thay thế trình biên dịch không phải chức năng của Repository.',
    theory:
      'Repository trong CI/CD là nơi lưu trữ và theo dõi lịch sử phiên bản mã nguồn, đồng thời đóng vai trò điểm khởi phát nhất quán cho các quy trình tự động hóa.',
    examTip:
      'Mọi quy trình CI/CD đều bắt đầu từ Repository (nguồn chân lý duy nhất cho mã nguồn và lịch sử phiên bản).',
    source: {
      name: 'freeCodeCamp Developer Quiz (DevOps)',
      url: 'https://www.freecodecamp.org/news/git-and-github-crash-course/',
      license: 'BSD-3-Clause',
      originalQuestion: "What is the role of a 'Repository' in Continuous Integration?",
    },
  },
  {
    id: 'SRC-TEAM-07',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['CI/CD', 'Test'],
    question:
      'Trong quy trình DevOps và kiểm thử tự động, chỉ số "Code Coverage" (độ phủ mã nguồn) dùng để đo lường điều gì?',
    options: [
      'Tổng số lượng Commit mà cả nhóm lập trình viên đã đẩy lên nhánh chính trong một ngày làm việc.',
      'Số lượng thành viên kỹ thuật cùng tham gia chỉnh sửa trên cùng một tệp mã nguồn trong một Sprint.',
      'Số lượng tệp tài nguyên hình ảnh và tệp cấu hình mới được thêm vào dự án trước khi đóng gói.',
      'Tỷ lệ phần trăm mã nguồn của dự án đã được thực thi qua bộ kiểm thử tự động.',
    ],
    correctIndex: 3,
    explanation:
      'Code Coverage là thước đo định lượng cho biết bao nhiêu phần trăm dòng mã, nhánh điều kiện hoặc hàm trong codebase đã được chạy qua khi thực thi bộ Test tự động (như JaCoCo trên Android). Chỉ số này giúp nhận diện vùng logic chưa được kiểm thử, tuy nhiên độ phủ cao không đồng nghĩa hoàn toàn không có lỗi. Ba phương án còn lại mô tả hoạt động Git hoặc số lượng tệp chứ không phải kiểm thử.',
    theory:
      'Code Coverage đo mức độ mã nguồn được bao phủ bởi bộ kiểm thử tự động (theo dòng, nhánh hoặc phương thức), hỗ trợ đánh giá rủi ro khi tích hợp trong CI/CD.',
    examTip:
      'Code Coverage cao cho thấy mã có được chạy qua Test, nhưng vẫn cần kiểm tra chất lượng câu lệnh khẳng định (assertion) trong từng bài Test.',
    source: {
      name: 'freeCodeCamp Developer Quiz (DevOps)',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/devops-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is code coverage in DevOps?',
    },
  },
  {
    id: 'SRC-TEAM-08',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git', 'Branch'],
    question:
      'Khi bạn đang sửa dở tính năng trên nhánh hiện tại (chưa muốn Commit vì mã chưa hoàn chỉnh) nhưng cần chuyển gấp sang nhánh khác để xử lý lỗi khẩn cấp, câu lệnh Git nào giúp cất tạm các thay đổi này để lấy lại sau?',
    options: [
      'git clone --later',
      'git stash',
      'git reset --hard',
      'git branch --save',
    ],
    correctIndex: 1,
    explanation:
      'Lệnh git stash lưu tạm các thay đổi chưa commit của những tệp đang được theo dõi (tracked) trong Working Directory và Staging Area vào một ngăn xếp tạm thời (thêm cờ -u nếu muốn cất cả tệp mới chưa tracked) rồi đưa thư mục làm việc về trạng thái sạch của HEAD, giúp chuyển nhánh an toàn. Khi quay lại, bạn dùng git stash pop hoặc git stash apply để khôi phục. Dùng git reset --hard sẽ xóa vĩnh viễn thay đổi chưa commit, còn git clone --later và git branch --save không phải cú pháp hợp lệ của Git.',
    theory:
      'git stash cung cấp vùng lưu trữ tạm thời dạng ngăn xếp cho các chỉnh sửa chưa hoàn thiện, giúp lập trình viên chuyển ngữ cảnh nhánh nhanh mà không cần tạo Commit dở dang.',
    examTip:
      'Nhớ cặp lệnh hay đi cùng nhau: git stash (cất tạm) -> chuyển nhánh xử lý -> quay lại dùng git stash pop (lấy ra và xóa khỏi ngăn xếp).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/how-to-use-git-stash-as-temporary-storage-84a0a1e37a43/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Git, how can you save uncommitted changes on your local machine so you can work on it later?',
    },
  },
  {
    id: 'SRC-TEAM-09',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git', 'Commit'],
    question:
      'Trước khi đưa thay đổi vào bản chụp Commit tiếp theo, câu lệnh Git nào hiển thị chi tiết từng dòng khác biệt giữa thư mục làm việc hiện tại (Working Directory) và vùng chờ (Staging Area)?',
    options: [
      'git diff',
      'git status',
      'git log -1',
      'git branch -v',
    ],
    correctIndex: 0,
    explanation:
      'Lệnh git diff mặc định so sánh nội dung chi tiết từng dòng đã thêm hoặc xóa giữa Working Directory và Staging Area (muốn so sánh Staging Area với Commit gần nhất thì thêm cờ --staged). Lệnh git status chỉ liệt kê tên các tệp thay đổi mà không hiển thị nội dung dòng mã, git log -1 xem thông tin Commit gần nhất, còn git branch -v xem danh sách nhánh cục bộ.',
    theory:
      'git diff giúp kiểm tra trực tiếp các dòng mã đã thay đổi giữa Working Directory và Staging Area (hoặc giữa hai Commit/nhánh), giảm sai sót trước khi Commit.',
    examTip:
      'Cần xem tên tệp thay đổi => git status; cần xem từng dòng code thêm/bớt chưa stage => git diff; xem dòng đã stage => git diff --staged.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/git-diff-command/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Git, which command is used to list differences between your current working directory and your staging area?',
    },
  },
  {
    id: 'SRC-TEAM-10',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Conflict', 'Merge'],
    question:
      'Sau khi bạn mở tệp bị xung đột trong quá trình hợp nhất nhánh, chọn giữ lại đoạn mã đúng và xóa sạch các ký hiệu đánh dấu xung đột, bước bắt buộc kế tiếp ngay sau đó trong Git là gì?',
    options: [
      'Chạy ngay lệnh git push để đẩy tệp vừa sửa thẳng lên nhánh từ xa mà không cần đánh dấu trạng thái.',
      'Chạy lệnh git init lại trong thư mục dự án để Git xây dựng mới toàn bộ chỉ mục theo dõi tệp.',
      'Chạy lệnh git add với tệp vừa giải quyết xung đột để đưa vào Staging Area và báo cho Git biết xung đột đã được xử lý.',
      'Chạy lệnh git clone lại kho lưu trữ từ xa để ghi đè lên thư mục làm việc hiện tại.',
    ],
    correctIndex: 2,
    explanation:
      'Git theo dõi các tệp đang xung đột trong Index ở trạng thái unmerged. Sau khi chỉnh sửa tệp và gỡ bỏ các dòng đánh dấu xung đột, bạn bắt buộc phải chạy git add <tệp-đã-xử-lý> để chuyển trạng thái tệp sang staged (đã giải quyết), sau đó mới có thể chạy git commit (hoặc git merge --continue) để hoàn tất quá trình Merge. Không thể đẩy ngay khi chưa hoàn tất merge commit, còn git init hay git clone đều làm sai lệch luồng xử lý.',
    theory:
      'Trong quy trình giải quyết Merge Conflict, lệnh git add đóng vai trò kép: vừa đưa phiên bản mã đã chỉnh sửa vào Staging Area vừa xác nhận với Git rằng xung đột tại tệp đó đã được xử lý xong.',
    examTip:
      'Quy trình chuẩn sau khi sửa file conflict: Lưu file sạch dấu xung đột -> git add <file> -> git commit (hoặc git merge --continue).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/resolve-merge-conflicts-in-git-a-practical-guide/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Git, what do you do right after resolving a merge conflict in a file?',
    },
  },
  {
    id: 'SRC-TEAM-11',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Commit', 'Git'],
    question:
      'Bạn vừa tạo xong một Commit cục bộ (chưa đẩy lên nhánh dùng chung) nhưng phát hiện gõ sai thông điệp Commit. Câu lệnh Git nào cho phép sửa trực tiếp thông điệp của Commit gần nhất này?',
    options: [
      'git checkout -b fix-message',
      'git stash pop',
      'git branch -m fix-message',
      'git commit --amend',
    ],
    correctIndex: 3,
    explanation:
      'Lệnh git commit --amend thay thế Commit gần nhất bằng một Commit mới với thông điệp được sửa lại (và cũng có thể gộp thêm thay đổi vừa stage nếu bạn quên thêm một tệp). Vì --amend tạo mã băm Commit mới, chỉ nên dùng trên Commit cục bộ chưa chia sẻ. Lệnh git branch -m chỉ đổi tên nhánh hiện tại, git checkout -b tạo nhánh mới, còn git stash pop lấy dữ liệu từ ngăn xếp stash.',
    theory:
      'git commit --amend cập nhật nội dung hoặc thông điệp của Commit đỉnh (HEAD) bằng cách tạo một Commit thay thế, giúp giữ lịch sử nhánh cục bộ gọn gàng trước khi đẩy lên remote.',
    examTip:
      'Phân biệt hai cờ sửa tên hay nhầm: git branch -m đổi tên nhánh; git commit --amend sửa Commit gần nhất.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://forum.freecodecamp.org/t/git-guide-how-to-amend-your-most-recent-git-commit-message/13186',
      license: 'BSD-3-Clause',
      originalQuestion: 'How do you change the latest commit message in Git?',
    },
  },
  {
    id: 'SRC-TEAM-12',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git', 'Commit'],
    question:
      'Bạn lỡ tay chạy git add cho tệp cấu hình cục bộ vào Staging Area nhưng muốn rút tệp đó khỏi vùng chờ Commit mà KHÔNG làm mất các dòng mã vừa sửa trong thư mục làm việc. Câu lệnh Git hiện đại nào thực hiện đúng yêu cầu này?',
    options: [
      'git restore <file-path>',
      'git restore --staged <file-path>',
      'git rm -f <file-path>',
      'git reset --hard HEAD',
    ],
    correctIndex: 1,
    explanation:
      'Lệnh git restore --staged <file-path> chỉ rút tệp ra khỏi Staging Area (unstage) và hoàn toàn giữ nguyên các chỉnh sửa đang có trong Working Directory. Ngược lại, git restore <file-path> (không có --staged) sẽ hủy các thay đổi trong Working Directory, git rm -f xóa luôn tệp khỏi cả ổ đĩa lẫn chỉ mục, còn git reset --hard HEAD xóa sạch toàn bộ thay đổi chưa commit của mọi tệp.',
    theory:
      'Cờ --staged trong lệnh git restore chỉ tác động lên vùng Staging Area (Index), giúp hoàn tác thao tác git add an toàn mà không ghi đè thư mục làm việc.',
    examTip:
      'Cẩn thận thiếu cờ --staged: git restore --staged giữ lại code đã sửa (chỉ unstage); git restore không cờ sẽ hoàn nguyên mất code vừa sửa.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.git-tower.com/learn/git/commands/git-restore',
      license: 'BSD-3-Clause',
      originalQuestion: 'How do you unstage a staged file in git?',
    },
  },
  {
    id: 'SRC-TEAM-13',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Branch', 'Git Workflow'],
    question:
      'Khi đẩy một nhánh tính năng mới tạo ở máy cục bộ lên kho từ xa origin lần đầu tiên bằng lệnh dưới đây, tùy chọn -u (viết tắt của --set-upstream) mang lại tác dụng gì?',
    codeSnippet: `git push -u origin feature/cart-sync`,
    options: [
      'Tự động hợp nhất ngay nhánh feature/cart-sync vào nhánh main trên máy chủ từ xa mà không cần tạo Pull Request.',
      'Xóa toàn bộ các nhánh cũ khác đang tồn tại trên kho từ xa origin để chỉ giữ lại nhánh vừa đẩy.',
      'Ghi đè ép buộc lịch sử Commit trên máy chủ từ xa tương đương với tùy chọn --force.',
      'Thiết lập liên kết theo dõi (upstream tracking) giữa nhánh cục bộ và nhánh từ xa tương ứng để các lần sau chỉ cần gõ git push hoặc git pull ngắn gọn.',
    ],
    correctIndex: 3,
    explanation:
      'Cờ -u (--set-upstream) lưu cấu hình ánh xạ giữa nhánh cục bộ feature/cart-sync và nhánh từ xa origin/feature/cart-sync. Nhờ liên kết này, các lệnh git status sẽ hiển thị chính xác bạn đang đi trước hay chậm sau remote bao nhiêu Commit, và những lần đồng bộ tiếp theo chỉ cần gõ git push hoặc git pull không cần nhắc lại tên remote và nhánh. Nó không tự động merge, không xóa nhánh và không force push.',
    theory:
      'Cú pháp git push -u <remote> <branch-name> vừa đẩy nhánh cục bộ lên máy chủ từ xa vừa đăng ký nhánh theo dõi đầu nguồn (upstream branch) cho các thao tác đồng bộ về sau.',
    examTip:
      'Chú ý đúng thứ tự tham số: git push -u <remote> <branch-name> (tên remote như origin đứng trước tên nhánh).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/10-important-git-commands-that-every-developer-should-know/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Git, how do you push a local branch to a remote repository?',
    },
  },
  {
    id: 'SRC-TEAM-14',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Pull Request', 'Code Review', 'Git Workflow'],
    question:
      'Trong quy trình phát triển nhóm sử dụng Pull Request kết hợp GitHub Actions, cách phân chia vai trò nào giữa kiểm tra tự động (CI status checks) và Code Review của đồng đội là hiệu quả nhất?',
    options: [
      'Giao cho CI kiểm chứng tự động biên dịch, định dạng mã và bộ Test trên từng Commit cập nhật PR, để reviewer tập trung đánh giá kiến trúc, logic nghiệp vụ, trường hợp biên và khả năng bảo trì.',
      'Yêu cầu reviewer tự tải mã về máy cá nhân, tự kiểm tra từng dấu cách thụt lề bằng mắt và chỉ chạy CI một tháng sau khi đã Merge vào main.',
      'Tắt hoàn toàn bước phê duyệt Code Review của con người ngay khi workflow GitHub Actions báo biên dịch thành công.',
      'Chỉ kích hoạt GitHub Actions khi reviewer để lại bình luận từ chối trên Pull Request để giảm số lượt chạy tự động.',
    ],
    correctIndex: 0,
    explanation:
      'GitHub Actions có thể tự động chạy các bước kiểm chứng khách quan và lặp lại (lint, phân tích tĩnh, biên dịch, unit test) ngay khi mở hoặc cập nhật Pull Request, hiển thị kết quả trực tiếp dưới dạng status check. Nhờ đó, con người không phải lãng phí thời gian soi lỗi cú pháp hay định dạng mà dồn toàn lực vào các vấn đề máy khó phát hiện như thiết kế kiến trúc, tính đúng đắn nghiệp vụ và độ dễ đọc mã nguồn.',
    theory:
      'Tích hợp GitHub Actions với Pull Request tạo vòng phản hồi hai lớp: tự động hóa xử lý kiểm chứng cú pháp/biên dịch/hồi quy, còn Code Review tập trung vào chất lượng thiết kế và ngữ nghĩa.',
    examTip:
      'Máy làm việc lặp lại khách quan (Lint, Build, Test); Người đánh giá tư duy thiết kế (Kiến trúc, Logic nghiệp vụ, Khả năng bảo trì).',
    source: {
      name: 'GitHub Docs — Understanding GitHub Actions',
      url: 'https://docs.github.com/en/actions',
      license: 'GitHub Docs',
    },
  },
  {
    id: 'SRC-TEAM-15',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Pipeline', 'Build', 'CI/CD'],
    question:
      'Trong hệ sinh thái DevOps và CI/CD hiện đại, "Ephemeral Environment" (môi trường tạm thời) thường được Pipeline khởi tạo cho từng nhánh tính năng có đặc điểm và lợi ích gì?',
    options: [
      'Là môi trường sản xuất vĩnh viễn không bao giờ được xóa đi nhằm lưu trữ toàn bộ bản sao lưu cơ sở dữ liệu khách hàng.',
      'Là công cụ trí tuệ nhân tạo tự động viết lại mã nguồn ứng dụng và tự thực hiện Code Review thay cho lập trình viên.',
      'Là môi trường cô lập, tồn tại tạm thời chứa phiên bản tự hoàn chỉnh của ứng dụng cho riêng một nhánh hoặc Pull Request để kiểm thử độc lập rồi tự thu hồi sau khi hoàn tất.',
      'Là một chế độ biên dịch tắt toàn bộ thư viện phụ thuộc để giảm dung lượng tệp nhị phân xuống còn một nửa.',
    ],
    correctIndex: 2,
    explanation:
      'Ephemeral Environment là môi trường chạy thử tạm thời được Pipeline CI/CD tự động dựng lên (thường theo từng nhánh tính năng hoặc Pull Request) chứa đầy đủ bản Build và dịch vụ liên quan, giúp QA, designer và reviewer kiểm tra thay đổi thực tế mà không giẫm chân nhau trên môi trường staging dùng chung. Khi Pull Request được hợp nhất hoặc đóng lại, môi trường này tự động bị hủy để tiết kiệm chi phí.',
    theory:
      'Ephemeral Environments cung cấp môi trường thực thi tạm thời, tự chứa (self-contained) theo từng nhánh/PR, giảm tắc nghẽn kiểm thử trên môi trường dùng chung và tăng độ tin cậy trước khi Merge.',
    examTip:
      'Gặp từ "Ephemeral" (ngắn hạn/tạm thời) trong DevOps => nhớ ngay: dựng tự động theo từng PR/nhánh để test cô lập, xong việc thì tự hủy.',
    source: {
      name: 'freeCodeCamp Developer Quiz (DevOps)',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/devops-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is an ephemeral environment in DevOps?',
    },
  },
  {
    id: 'SRC-TEAM-16',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Branch', 'Commit', 'Merge'],
    question:
      'Nhánh develop hiện có 15 Commit mới cho phiên bản kế tiếp, trong đó chỉ có duy nhất một Commit (mã a8f3c12) sửa lỗi sập ứng dụng cần đưa gấp sang nhánh release/2.1 mà KHÔNG kéo theo 14 Commit tính năng còn lại. Cách xử lý chuẩn trong Git là gì và cần lưu ý hệ quả nào?',
    codeSnippet: `# Lịch sử nhánh develop (15 Commit mới so với nhánh release/2.1):
* f91d204 feat: loyalty points screen
* a8f3c12 fix: crash when cart is empty   <-- chỉ cần đưa Commit này sang release/2.1
* 4c0b8e1 feat: dark mode toggle
... (12 Commit tính năng khác trên develop)`,
    options: [
      'Dùng git merge develop trên release/2.1 vì Git tự động bỏ qua 14 Commit tính năng và chỉ chọn Commit sửa lỗi.',
      'Dùng git cherry-pick a8f3c12 để sao chép riêng thay đổi của Commit đó áp dụng lên release/2.1; cần lưu ý Git sẽ sinh một Commit mới mang mã băm khác và vẫn có thể phát sinh xung đột nếu phụ thuộc ngữ cảnh mã khác biệt.',
      'Dùng git rebase develop trên release/2.1 để xóa toàn bộ lịch sử cũ của nhánh phát hành và thay bằng mã nguồn nhánh develop.',
      'Dùng git reset --hard a8f3c12 trên release/2.1 để giữ nguyên mã băm cũ mà không làm thay đổi các tệp khác của nhánh phát hành.',
    ],
    correctIndex: 1,
    explanation:
      'Lệnh git cherry-pick <commit-hash> (chạy sau khi đã đứng trên nhánh release/2.1) trích xuất đúng phần thay đổi (diff) của một Commit chỉ định từ nhánh khác và áp dụng tạo thành một Commit mới trên đỉnh nhánh hiện tại. Vì là Commit mới có cha khác, mã băm (SHA-1/SHA-256) sẽ khác với Commit gốc và vẫn cần giải quyết xung đột nếu mã xung quanh ở release/2.1 khác với develop. Dùng git merge hoặc git rebase sẽ kéo toàn bộ chuỗi Commit của nhánh develop sang, còn git reset --hard a8f3c12 sẽ dời hẳn con trỏ release/2.1 sang Commit a8f3c12 (kéo theo toàn bộ lịch sử cha của nó trên develop và làm mất các Commit riêng của nhánh phát hành).',
    theory:
      'git cherry-pick cho phép chọn lọc và áp dụng từng Commit đơn lẻ từ nhánh khác sang nhánh hiện tại, hữu ích cho bản vá khẩn cấp nhưng tạo Commit bản sao có mã băm mới.',
    examTip:
      'Muốn lấy ĐÚNG 1 (hoặc vài) Commit lẻ từ nhánh khác mà không merge cả nhánh => chọn git cherry-pick.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://www.freecodecamp.org/news/the-git-cherry-pick-command/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Git, which command is used to choose a commit from one branch and apply it to another?',
    },
  },
  {
    id: 'SRC-TEAM-17',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Git', 'Commit', 'Test'],
    question:
      'Ứng dụng di động phát sinh lỗi tính sai phí vận chuyển ở phiên bản hiện tại, trong khi bản dựng cách đây 200 Commit chạy hoàn toàn đúng. Câu lệnh Git nào hỗ trợ khoanh vùng chính xác Commit đầu tiên đưa lỗi vào bằng tìm kiếm nhị phân (và có thể kết hợp chạy Test tự động)?',
    codeSnippet: `# Bối cảnh truy vết lỗi hồi quy:
$ git rev-list --count v1.4.0..HEAD
200
# Mốc v1.4.0 : ./gradlew testDebugUnitTest -> PASS
# Mốc HEAD   : ./gradlew testDebugUnitTest -> FAIL (sai phí vận chuyển)`,
    options: [
      'git diff v1.4.0..HEAD',
      'git blame ShippingCalculator.kt',
      'git reflog --all',
      'git bisect start HEAD v1.4.0',
    ],
    correctIndex: 3,
    explanation:
      'Lệnh git bisect thực hiện tìm kiếm nhị phân (binary search) trên dải lịch sử giữa một Commit đang lỗi (bad, ở đây là HEAD) và một Commit đã biết đúng (good, ở đây là v1.4.0) — viết gọn thành git bisect start HEAD v1.4.0, chỉ cần khoảng log2(200) ≈ 8 bước kiểm tra thay vì duyệt tuần tự 200 Commit. Đặc biệt, bạn có thể chạy tiếp git bisect run ./gradlew testDebugUnitTest để tự động khoanh vùng chính xác Commit gây lỗi hồi quy. Lệnh git diff chỉ cho thấy tổng khác biệt gộp, git blame chỉ xem ai sửa dòng cuối cùng, còn git reflog theo dõi lịch sử di chuyển HEAD cục bộ.',
    theory:
      'git bisect ứng dụng thuật toán tìm kiếm nhị phân theo độ phức tạp O(log n) trên đồ thị lịch sử Commit, cho phép tự động hóa truy vết lỗi hồi quy khi kết hợp cùng bộ Test.',
    examTip:
      'Thấy bài toán "tìm đúng Commit gây bug trong hàng trăm Commit lịch sử bằng tìm kiếm nhị phân" => chọn ngay git bisect.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git)',
      url: 'https://git-scm.com/docs/git-bisect',
      license: 'BSD-3-Clause',
      originalQuestion: "In Git, what is the purpose of the 'git bisect' command?",
    },
  },
  {
    id: 'SRC-TEAM-18',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Git', 'Commit'],
    question:
      'Theo thiết kế cốt lõi trong tài liệu Pro Git, Git đảm bảo tính toàn vẹn dữ liệu (integrity) và phát hiện mọi thay đổi dù nhỏ nhất đối với tệp tin hoặc lịch sử Commit bằng cơ chế nào?',
    options: [
      'Mọi đối tượng dữ liệu đều được tính mã băm kiểm tra (checksum SHA-1/SHA-256) trước khi lưu trữ và được tham chiếu xuyên suốt bằng chính mã băm đó.',
      'Git tự động tải lại toàn bộ thư mục dự án từ máy chủ trung tâm mỗi giây để so sánh kích thước tệp theo đơn vị byte.',
      'Git chỉ kiểm tra dấu thời gian chỉnh sửa cuối cùng (last-modified timestamp) do hệ điều hành cung cấp mà không kiểm tra nội dung tệp.',
      'Git mã hóa toàn bộ kho lưu trữ bằng mật khẩu cá nhân của trưởng nhóm và chặn mọi lập trình viên xem lịch sử cũ.',
    ],
    correctIndex: 0,
    explanation:
      'Mọi tệp (blob), cây thư mục (tree) và bản ghi Commit trong Git đều được băm mật mã (SHA-1, và hỗ trợ SHA-256 ở bản mới) trước khi ghi vào cơ sở dữ liệu đối tượng và được định danh bằng chính giá trị checksum đó. Vì mỗi Commit còn chứa mã băm của cây tệp và của Commit cha, bất kỳ sự thay đổi hay hỏng dữ liệu nào ở một tệp hoặc một Commit quá khứ đều làm biến đổi mã băm và lập tức bị Git phát hiện.',
    theory:
      'Tính toàn vẹn (Integrity) của Git dựa trên cấu trúc lưu trữ định địa chỉ theo nội dung (content-addressable filesystem): mọi đối tượng đều được tính checksum mật mã trước khi lưu.',
    examTip:
      'Cốt lõi giúp Git chống giả mạo/hỏng âm thầm lịch sử: mọi thứ đều được tính checksum (mã băm SHA-1/SHA-256) và tham chiếu theo chính mã băm đó.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Git) / Pro Git',
      url: 'https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F#',
      license: 'BSD-3-Clause',
      originalQuestion: 'How does Git know that changes have been made to a file?',
    },
  },
  {
    id: 'SRC-TEAM-19',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['CI/CD', 'Pipeline', 'Build', 'Test'],
    question:
      'Quan sát cấu hình GitHub Actions Pipeline dưới đây cho ứng dụng Android. Khi có Pull Request mới, mối quan hệ thực thi giữa các job sẽ diễn ra như thế nào?',
    codeSnippet: `on: [pull_request]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./gradlew ktlintCheck
  unit-test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        variant: [FreeDebug, ProDebug]
    steps:
      - uses: actions/checkout@v4
      - run: ./gradlew test\${{ matrix.variant }}UnitTest
  package:
    needs: [lint, unit-test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./gradlew assembleRelease`,
    options: [
      'Job package luôn chạy đầu tiên để đóng gói bản phát hành, sau đó mới chạy lint và unit-test nếu còn thời gian.',
      'Các biến thể FreeDebug và ProDebug bị gộp chung vào một lệnh duy nhất và nếu lint thất bại thì package vẫn tiếp tục đóng gói bình thường.',
      'Job lint cùng hai tổ hợp ma trận của unit-test (FreeDebug và ProDebug) có thể chạy song song; job package chỉ bắt đầu khi cả lint và toàn bộ ma trận unit-test đều vượt qua thành công.',
      'Cấu hình needs: [lint, unit-test] chỉ mang tính chú thích tài liệu và không ảnh hưởng tới thứ tự thực thi của các job trong Pipeline.',
    ],
    correctIndex: 2,
    explanation:
      'Trong GitHub Actions, các job không phụ thuộc lẫn nhau (lint và unit-test) mặc định chạy song song để rút ngắn thời gian phản hồi. Khối strategy.matrix tự động sinh hai lần chạy độc lập cho FreeDebug (testFreeDebugUnitTest) và ProDebug (testProDebugUnitTest). Từ khóa needs: [lint, unit-test] định nghĩa phụ thuộc bắt buộc: job package bị giữ lại cho tới khi cả lint và mọi biến thể trong unit-test đều thành công (nếu bất kỳ biến thể nào lỗi, package bị bỏ qua).',
    theory:
      'GitHub Actions cho phép tăng tốc kiểm chứng bằng chạy song song kết hợp strategy.matrix cho nhiều biến thể Build/Test, đồng thời kiểm soát cổng chuyển giai đoạn bằng từ khóa needs.',
    examTip:
      'Đọc YAML GitHub Actions: không có needs => chạy song song; có needs => chờ tất cả job liệt kê hoàn thành xanh mới chạy; matrix => nhân bản job theo tổ hợp cấu hình.',
    source: {
      name: 'GitHub Docs — Workflow syntax for GitHub Actions',
      url: 'https://docs.github.com/en/actions',
      license: 'GitHub Docs',
    },
  },
  {
    id: 'SRC-TEAM-20',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Conflict', 'Pull Request', 'Code Review', 'Git Workflow'],
    question:
      'Một Pull Request đang trong quá trình Code Review (đã có nhiều bình luận gắn theo từng Commit và dòng mã) đột nhiên bị báo Merge Conflict do nhánh main vừa nhận cập nhật mới từ đồng đội. Cách xử lý nào vừa giải quyết xung đột an toàn vừa giữ rõ ràng ngữ cảnh cho reviewer và CI?',
    options: [
      'Dùng cờ ghi đè tự động giữ nguyên toàn bộ mã của nhánh tính năng và tắt bước chạy kiểm thử CI để gộp nhanh vào main.',
      'Kéo cập nhật mới nhất từ main, hợp nhất vào nhánh PR để giải quyết xung đột thủ công kèm chạy lại Build/Test cục bộ, sau đó đẩy Commit giải quyết xung đột lên để reviewer kiểm tra lại diff và CI chạy xác minh trên trạng thái mới.',
      'Đóng ngay Pull Request hiện tại, xóa toàn bộ bình luận góp ý trước đó rồi sao chép thủ công tệp mã nguồn đè trực tiếp lên nhánh main.',
      'Giữ nguyên các dòng đánh dấu xung đột trong tệp và yêu cầu người quản trị kho lưu trữ tự chỉnh sửa trực tiếp sau khi đã gộp vào nhánh chính.',
    ],
    correctIndex: 1,
    explanation:
      'Khi nhánh đích main tiến lên gây xung đột với Pull Request đang review, việc hợp nhất main vào nhánh tính năng (tạo Commit giải quyết xung đột rõ ràng), kiểm chứng biên dịch/test rồi đẩy lên giúp bảo toàn toàn bộ lịch sử bình luận gắn với các Commit cũ trong buổi Code Review, đồng thời cho phép reviewer xem riêng phần xử lý xung đột và kích hoạt CI xác minh lại bản hợp nhất. Ghi đè mù quáng dễ xóa mất tính năng của đồng đội, còn bỏ qua CI hay gộp thẳng lên main đều phá vỡ kỷ luật chất lượng.',
    theory:
      'Trong quy trình Pull Request cộng tác, giải quyết xung đột bằng cách tích hợp cập nhật mới nhất từ nhánh đích và đẩy Commit minh bạch giúp giữ ngữ cảnh Code Review và bắt buộc CI kiểm chứng lại trạng thái sau hợp nhất.',
    examTip:
      'Xung đột trên PR đang review: Luôn đồng bộ main về nhánh PR -> giải quyết có kiểm chứng Build/Test -> đẩy lên để reviewer và CI xác nhận lại.',
    source: {
      name: 'Pro Git (2nd Edition) — Branching & Distributed Workflows',
      url: 'https://git-scm.com/book/en/v2',
      license: 'CC BY-NC-SA 3.0',
    },
  },
];
