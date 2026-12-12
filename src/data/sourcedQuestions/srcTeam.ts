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
      'GitHub là hệ thống quản lý phiên bản chạy cục bộ, còn Git là dịch vụ đám mây lưu trữ kho mã nguồn nhóm.',
      'Git là hệ thống quản lý phiên bản phân tán, còn GitHub là nền tảng lưu trữ kho Git và cộng tác trực tuyến.',
      'Git và GitHub là hai phiên bản miễn phí và trả phí của cùng một công cụ quản lý mã nguồn tập trung.',
      'Git chỉ dùng để theo dõi thay đổi cục bộ của một cá nhân, còn GitHub là thành phần bắt buộc để tạo nhánh Git.',
    ],
    correctIndex: 1,
    hint: 'Một bên là công cụ dòng lệnh chạy ngay trên máy bạn kể cả khi không có mạng, bên kia là dịch vụ web lưu trữ và hỗ trợ Pull Request — phân biệt vai trò từng bên.',
    explanation:
      'Git là hệ thống quản lý phiên bản phân tán (DVCS) cài trên máy lập trình viên để theo dõi lịch sử thay đổi, tạo nhánh và hợp nhất mã nguồn ngay cả khi ngoại tuyến. GitHub là dịch vụ lưu trữ kho Git trên đám mây, bổ sung các tính năng cộng tác như Pull Request, Issues và Actions. Việc đảo ngược vai trò hai công cụ, xem chúng là hai gói giá của cùng một hệ thống tập trung, hay cho rằng cần GitHub mới tạo được nhánh Git đều sai.',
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
      'Tệp mới được tạo lần đầu trong thư mục làm việc và chưa từng được Git đưa vào danh sách theo dõi.',
      'Tệp đã được lưu thành Commit hoàn chỉnh trong kho cục bộ và đang chờ đẩy lên máy chủ từ xa.',
      'Tệp đã được đưa vào vùng chờ Staging Area và sẵn sàng đóng gói ngay lập tức không cần chạy git add.',
      'Tệp đã có thay đổi nội dung trong thư mục làm việc nhưng chưa được đưa vào vùng chờ Staging Area.',
    ],
    correctIndex: 3,
    hint: 'Hãy hình dung chuỗi ba trạng thái của tệp đã được Git theo dõi: sửa trong thư mục làm việc -> chạy git add -> chạy git commit. "Modified" nằm ở bước nào?',
    explanation:
      'Git quản lý tệp được theo dõi qua ba trạng thái chính: Modified (đã sửa trong Working Directory nhưng chưa stage/commit), Staged (đã chạy git add để chuẩn bị cho bản chụp kế tiếp) và Committed (đã lưu an toàn vào cơ sở dữ liệu lịch sử cục bộ). Do đó, trạng thái Modified khác với tệp mới chưa theo dõi (Untracked), chưa nằm trong Staging Area và cũng chưa được lưu vào Local Repository.',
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
      'git checkout feature-login',
      'git branch feature-login',
      'git switch feature-login',
    ],
    correctIndex: 0,
    hint: 'Một số lệnh chỉ tạo nhánh mà không chuyển, số khác chỉ chuyển sang nhánh đã có sẵn — cờ nào giúp gộp cả hai thao tác tạo và chuyển?',
    explanation:
      'Lệnh git checkout -b feature-login (hoặc cú pháp mới hơn git switch -c feature-login) thực hiện gộp hai bước: tạo nhánh mới tại Commit hiện tại và chuyển con trỏ HEAD sang nhánh đó. Lệnh git branch feature-login chỉ tạo nhánh mà vẫn giữ bạn ở nhánh cũ, còn git checkout feature-login và git switch feature-login (thiếu cờ -b/-c) chỉ chuyển sang nhánh đã tồn tại trước đó và sẽ báo lỗi nếu nhánh chưa có.',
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
      'git show',
      'git diff',
      'git log',
      'git status',
    ],
    correctIndex: 2,
    hint: 'Phân biệt giữa lệnh xem trạng thái tệp hiện tại, lệnh so sánh từng dòng thay đổi, lệnh xem một đối tượng lẻ và lệnh duyệt nhật ký lịch sử các bản ghi.',
    explanation:
      'Lệnh git log truy xuất danh sách các Commit từ HEAD lùi về trước theo thứ tự thời gian đảo ngược kèm mã băm, tác giả, thời gian và thông điệp Commit (có thể kết hợp --oneline hoặc -p để xem gọn hoặc kèm chi tiết thay đổi). Ngược lại, git status chỉ kiểm tra trạng thái thư mục làm việc, git diff so sánh khác biệt từng dòng mã, còn git show mặc định chỉ hiển thị chi tiết một đối tượng/Commit đơn lẻ thay vì liệt kê chuỗi lịch sử.',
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
      'git fetch',
    ],
    correctIndex: 2,
    hint: 'Cần phân biệt giữa việc chỉ tải dữ liệu nhánh từ xa về kho cục bộ và thao tác thực sự kết hợp (hợp nhất) lịch sử của hai nhánh lại với nhau.',
    explanation:
      'Lệnh git merge <branch-name> lấy toàn bộ chuỗi thay đổi từ nhánh chỉ định và hợp nhất vào nhánh đích hiện đang được trỏ bởi HEAD. Lệnh git clone dùng để tải bản sao một kho từ xa về máy, git branch dùng để liệt kê/tạo/xóa nhánh, còn git fetch chỉ tải các Commit mới từ máy chủ từ xa về các nhánh theo dõi mà chưa tích hợp vào nhánh làm việc hiện tại.',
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
      'Tự động cấp phát tài nguyên máy chủ hạ tầng mỗi khi lượng người dùng truy cập ứng dụng tăng đột biến.',
      'Biên dịch mã nguồn thành gói cài đặt APK/IPA và tự động phân phối trực tiếp lên Google Play và App Store.',
    ],
    correctIndex: 0,
    hint: 'Trong chuỗi CI/CD, mọi bước build và test tự động đều khởi phát từ nơi lưu giữ lịch sử mã nguồn chung — tách nó khỏi công cụ build hay giám sát.',
    explanation:
      'Trong CI/CD, Repository (thường dùng Git) đóng vai trò trung tâm lưu trữ và kiểm soát phiên bản mã nguồn của toàn đội. Mọi thay đổi được đẩy lên hoặc tạo Pull Request trên Repository đều trở thành sự kiện kích hoạt chuỗi biên dịch và kiểm thử tự động. Giám sát ứng dụng sau phát hành (APM), cấp phát hạ tầng tự động (Auto-scaling) hay đóng gói/phân phối ứng dụng đều là trách nhiệm của các hệ thống khác trong chuỗi DevOps chứ không phải bản thân Repository.',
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
    hint: 'Gắn hai từ "Code" và "Coverage" vào ngữ cảnh kiểm thử tự động: con số phần trăm này đo bộ Test đã chạy qua bao nhiêu phần mã nguồn?',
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
      'git clean',
      'git stash',
      'git reset',
      'git revert',
    ],
    correctIndex: 1,
    hint: 'Loại trừ các lệnh dùng để xóa tệp, lùi con trỏ lịch sử hoặc tạo Commit đảo ngược — lệnh nào hoạt động như một ngăn xếp cất giữ tạm thời?',
    explanation:
      'Lệnh git stash lưu tạm các thay đổi chưa commit của những tệp đang được theo dõi (tracked) trong Working Directory và Staging Area vào một ngăn xếp tạm thời (thêm cờ -u nếu muốn cất cả tệp mới chưa tracked) rồi đưa thư mục làm việc về trạng thái sạch của HEAD, giúp chuyển nhánh an toàn. Khi quay lại, bạn dùng git stash pop hoặc git stash apply để khôi phục. Ngược lại, git clean xóa các tệp chưa theo dõi, git reset di chuyển con trỏ nhánh/Index, còn git revert tạo Commit mới để đảo ngược một Commit cũ đã tồn tại.',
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
    hint: 'Cần xem chi tiết từng dòng mã thêm/xóa (difference) chứ không chỉ liệt kê tên tệp thay đổi, thông tin Commit đỉnh hay danh sách nhánh.',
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
      'Chạy ngay lệnh git push để đẩy tệp vừa chỉnh sửa thẳng lên nhánh từ xa mà không cần tạo Commit hợp nhất.',
      'Chạy ngay lệnh git commit -m mà không cần chạy git add vì tệp đã được Git theo dõi từ trước khi hợp nhất.',
      'Chạy lệnh git add với tệp đã xử lý để đưa vào Staging Area và xác nhận xung đột đã được giải quyết.',
      'Chạy lại lệnh git merge với nhánh nguồn để Git tự động kiểm tra lại và đóng tiến trình hợp nhất.',
    ],
    correctIndex: 2,
    hint: 'Git đánh dấu tệp xung đột ở trạng thái "unmerged" trong Index — bạn phải dùng lệnh nào để báo với Git rằng tệp đó đã sạch xung đột trước khi Commit?',
    explanation:
      'Git theo dõi các tệp đang xung đột trong Index ở trạng thái unmerged. Sau khi chỉnh sửa tệp và gỡ bỏ các dòng đánh dấu xung đột, bạn bắt buộc phải chạy git add <tệp-đã-xử-lý> để chuyển trạng thái tệp sang staged (đã giải quyết), sau đó mới có thể chạy git commit (hoặc git merge --continue) để hoàn tất quá trình Merge. Chạy thẳng git commit mà bỏ qua git add sẽ bị Git từ chối vì tệp vẫn đang unmerged, không thể git push khi chưa hoàn tất merge commit, và chạy lại git merge cũng bị chặn khi tiến trình hợp nhất cũ chưa kết thúc.',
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
      'git revert HEAD',
      'git reset --soft HEAD~1',
      'git branch -m fix-msg',
      'git commit --amend',
    ],
    correctIndex: 3,
    hint: 'Loại trừ lệnh đổi tên nhánh, lệnh tạo Commit đảo ngược mới và lệnh hoàn tác Commit về Staging — cờ nào đi kèm `git commit` để tu chỉnh ngay Commit đỉnh?',
    explanation:
      'Lệnh git commit --amend thay thế trực tiếp Commit gần nhất bằng một Commit mới với thông điệp được sửa lại (và cũng có thể gộp thêm thay đổi vừa stage nếu bạn quên thêm một tệp). Vì --amend tạo mã băm Commit mới, chỉ nên dùng trên Commit cục bộ chưa chia sẻ. Ngược lại, git branch -m chỉ đổi tên nhánh hiện tại, git revert HEAD tạo thêm một Commit mới đảo ngược toàn bộ thay đổi của HEAD, còn git reset --soft HEAD~1 tháo bỏ Commit đỉnh trả thay đổi về Staging thay vì mở sửa trực tiếp thông điệp.',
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
      'git restore --worktree <file-path>',
      'git restore --staged <file-path>',
      'git checkout HEAD -- <file-path>',
      'git rm --force <file-path>',
    ],
    correctIndex: 1,
    hint: 'Cần tác động duy nhất lên vùng Staging Area (Index) mà giữ nguyên Working Directory — hãy chọn đúng cờ chỉ định đích khôi phục của lệnh `git restore`.',
    explanation:
      'Lệnh git restore --staged <file-path> chỉ rút tệp ra khỏi Staging Area (unstage) và hoàn toàn giữ nguyên các chỉnh sửa đang có trong Working Directory. Ngược lại, git restore --worktree <file-path> (cũng là hành vi mặc định khi không truyền --staged) sẽ ghi đè làm mất thay đổi trong Working Directory, git checkout HEAD -- <file-path> khôi phục cả Index lẫn Working Directory về HEAD gây mất mã vừa sửa, còn git rm --force xóa hẳn tệp khỏi ổ đĩa lẫn chỉ mục.',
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
      'Tự động hợp nhất nhánh feature/cart-sync vào nhánh main trên máy chủ từ xa mà không cần Pull Request.',
      'Xóa các nhánh cũ không còn hoạt động trên kho từ xa origin để chỉ giữ lại nhánh tính năng vừa mới đẩy lên.',
      'Ghi đè ép buộc lịch sử Commit trên kho từ xa tương đương tùy chọn --force nhằm bỏ qua lỗi khác biệt lịch sử.',
      'Thiết lập liên kết theo dõi upstream giữa nhánh cục bộ và nhánh từ xa để các lần sau chỉ cần gõ git push.',
    ],
    correctIndex: 3,
    hint: 'Dịch nghĩa từ khóa "--set-upstream": tùy chọn này ghi nhớ mối liên kết đầu nguồn giữa nhánh cục bộ và nhánh từ xa để phục vụ các lần đồng bộ tiếp theo.',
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
      'Để CI tự động kiểm chứng lint, build và test trên PR, để reviewer tập trung vào kiến trúc và logic nghiệp vụ.',
      'Yêu cầu reviewer tải nhánh PR về máy tự chạy kiểm thử và soi định dạng, chỉ chạy CI sau khi đã hợp nhất vào main.',
      'Bỏ qua bước phê duyệt Code Review thủ công của đồng đội ngay khi toàn bộ kiểm tra tự động trong GitHub Actions xanh.',
      'Chỉ kích hoạt workflow GitHub Actions sau khi reviewer đã phê duyệt xong mã nguồn nhằm tiết kiệm phút chạy máy chủ CI.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến thế mạnh bổ trợ giữa máy và người: công việc nào lặp đi lặp lại, khách quan nên tự động hóa sớm trên từng PR, còn việc nào cần tư duy con người?',
    explanation:
      'GitHub Actions có thể tự động chạy các bước kiểm chứng khách quan và lặp lại (lint, phân tích tĩnh, biên dịch, unit test) ngay khi mở hoặc cập nhật Pull Request, hiển thị kết quả trực tiếp dưới dạng status check. Nhờ đó, con người không phải lãng phí thời gian soi lỗi cú pháp, định dạng hay review mã nguồn còn chưa biên dịch được mà dồn toàn lực vào các vấn đề máy khó phát hiện như thiết kế kiến trúc, tính đúng đắn nghiệp vụ và độ dễ đọc mã nguồn. Bỏ qua Code Review hay trì hoãn CI tới tận lúc sau review/merge đều làm giảm chất lượng và chậm phản hồi.',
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
      'Môi trường staging cố định dùng chung dài hạn cho toàn đội dự án để lưu trữ dữ liệu kiểm thử xuyên suốt các Sprint.',
      'Môi trường giả lập chạy hoàn toàn ngoại tuyến trên máy cá nhân lập trình viên nhằm thay thế các bước kiểm thử của CI.',
      'Môi trường cô lập tạm thời dựng tự động theo từng nhánh hoặc PR để kiểm thử độc lập rồi tự thu hồi sau khi xong.',
      'Chế độ biên dịch rút gọn của Pipeline giúp bỏ qua các thư viện phụ thuộc bên thứ ba để giảm thời gian đóng gói bản Build.',
    ],
    correctIndex: 2,
    hint: 'Từ "Ephemeral" nghĩa là ngắn ngủi, thoáng qua — khác với môi trường staging cố định dùng chung, vòng đời của môi trường này gắn liền với điều gì?',
    explanation:
      'Ephemeral Environment là môi trường chạy thử tạm thời được Pipeline CI/CD tự động dựng lên (thường theo từng nhánh tính năng hoặc Pull Request) chứa đầy đủ bản Build và dịch vụ liên quan, giúp QA, designer và reviewer kiểm tra thay đổi thực tế mà không giẫm chân nhau như trên môi trường staging dùng chung dài hạn. Khi Pull Request được hợp nhất hoặc đóng lại, môi trường này tự động bị hủy để tiết kiệm chi phí. Nó không phải môi trường chạy ngoại tuyến trên máy cá nhân và cũng không phải chế độ biên dịch lược bỏ thư viện.',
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
      'Dùng git merge develop trên release/2.1 vì Git tự nhận diện Commit tiền tố fix và bỏ qua 14 Commit tính năng.',
      'Dùng git cherry-pick a8f3c12 trên release/2.1; Git tạo Commit mới có mã băm khác và vẫn có thể phát sinh xung đột mã.',
      'Dùng git rebase develop trên release/2.1 để đặt riêng bản vá lỗi lên đầu lịch sử mà không mang theo Commit khác.',
      'Dùng git reset --hard a8f3c12 trên release/2.1 để giữ nguyên mã băm cũ mà không làm thay đổi tệp khác trên nhánh.',
    ],
    correctIndex: 1,
    hint: 'Merge và rebase đều kéo cả chuỗi nhánh; lệnh Git nào cho phép chọn đúng một Commit lẻ sang nhánh hiện tại — và mã băm của nó có giữ nguyên?',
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
      'git reflog --date=relative',
      'git bisect start HEAD v1.4.0',
    ],
    correctIndex: 3,
    hint: 'Chú ý cụm "tìm kiếm nhị phân" trên dải 200 Commit giữa mốc đúng (good) và mốc lỗi (bad) để thu hẹp xuống chỉ còn khoảng 8 bước kiểm tra.',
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
      'Mọi đối tượng dữ liệu đều được tính mã băm kiểm tra (checksum SHA-1/SHA-256) trước khi lưu và định danh bằng chính mã đó.',
      'Git đối chiếu định kỳ dung lượng byte của từng tệp cục bộ với bản sao lưu giữ trên máy chủ từ xa trước mỗi Commit.',
      'Git chỉ dựa vào dấu thời gian chỉnh sửa cuối (last-modified timestamp) do hệ điều hành ghi nhận mà bỏ qua nội dung.',
      'Git lưu bản sao nhị phân đầy đủ theo số thứ tự phiên bản tăng dần thay vì sử dụng cơ chế định danh theo nội dung.',
    ],
    correctIndex: 0,
    hint: 'Vì sao mỗi Commit trong Git có một chuỗi ký tự thập lục phân dài thay vì số thứ tự 1, 2, 3, và điều gì xảy ra nếu một bit dữ liệu bên trong bị thay đổi?',
    explanation:
      'Mọi tệp (blob), cây thư mục (tree) và bản ghi Commit trong Git đều được băm mật mã (SHA-1, và hỗ trợ SHA-256 ở bản mới) trước khi ghi vào cơ sở dữ liệu đối tượng và được định danh bằng chính giá trị checksum đó. Vì mỗi Commit còn chứa mã băm của cây tệp và của Commit cha, bất kỳ sự thay đổi hay hỏng dữ liệu nào ở một tệp hoặc một Commit quá khứ đều làm biến đổi mã băm và lập tức bị Git phát hiện. Git hoạt động phân tán không cần so sánh liên tục với máy chủ, không chỉ tin vào timestamp và không đánh số tuần tự kiểu SVN.',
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
      'Job package luôn chạy trước để đóng gói bản phát hành, sau đó mới chạy lint và unit-test kiểm chứng gói đầu ra.',
      'Hai biến thể FreeDebug và ProDebug chạy gộp trong một lệnh duy nhất và package vẫn chạy nếu lint thất bại.',
      'Job lint và hai biến thể ma trận của unit-test có thể chạy song song; job package chỉ bắt đầu khi cả hai đều đạt.',
      'Từ khóa needs: [lint, unit-test] chỉ dùng hiển thị sơ đồ trực quan và không ép buộc thứ tự thực thi các job.',
    ],
    correctIndex: 2,
    hint: 'Đọc hai từ khóa điều phối trong YAML: job không có `needs` chạy song song hay nối tiếp, `matrix` tách mấy lần chạy, và `needs` chặn job nào?',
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
      'Dùng tùy chọn ghi đè ưu tiên toàn bộ mã của nhánh tính năng và tạm tắt bước CI để gộp nhanh vào nhánh main.',
      'Hợp nhất cập nhật main vào nhánh PR, xử lý xung đột kèm chạy Build/Test rồi đẩy Commit mới để reviewer và CI xác minh.',
      'Đóng Pull Request hiện tại, xóa ngữ cảnh bình luận cũ rồi sao chép thủ công tệp mã nguồn đè trực tiếp lên nhánh main.',
      'Thực hiện rebase và force-push viết lại toàn bộ lịch sử Commit của PR khiến các bình luận gắn dòng cũ bị mất ngữ cảnh.',
    ],
    correctIndex: 1,
    hint: 'Khi PR đã có nhiều bình luận gắn vào các Commit cũ, làm sao vừa tích hợp thay đổi mới của `main` an toàn, vừa tránh viết lại lịch sử đang được review?',
    explanation:
      'Khi nhánh đích main tiến lên gây xung đột với Pull Request đang review, việc hợp nhất main vào nhánh tính năng (tạo Commit giải quyết xung đột rõ ràng), kiểm chứng biên dịch/test rồi đẩy lên giúp bảo toàn toàn bộ lịch sử bình luận gắn với các Commit cũ trong buổi Code Review, đồng thời cho phép reviewer xem riêng phần xử lý xung đột và kích hoạt CI xác minh lại bản hợp nhất. Ngược lại, rebase kèm force-push sẽ viết lại mã băm Commit dễ làm mất ngữ cảnh review trên các bình luận cũ, ghi đè mù quáng dễ xóa mất tính năng của đồng đội, còn đóng PR để đẩy thẳng lên main phá vỡ kỷ luật chất lượng.',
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
