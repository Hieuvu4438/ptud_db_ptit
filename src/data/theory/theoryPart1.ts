import type { TopicTheory } from '../../types/theory';

export const THEORY_PART_1: readonly TopicTheory[] = [
  {
    topicId: 'MAD-MVP',
    readingMinutes: 5,
    learningObjectives: [
      'Phân biệt chính xác Problem Discovery, Pain Point, Customer vs User và Solution trước khi lập trình.',
      'Hiểu bản chất MVP (Minimum Viable Product) so với Prototype và MMP; tránh lỗi hiểu sai MVP là bản sơ sài nhiều lỗi.',
      'Viết User Story chuẩn công thức Who–What–Why, đánh giá chất lượng bằng tiêu chí INVEST và quản lý Product Backlog.',
      'Áp dụng thành thạo kỹ thuật ưu tiên MoSCoW, RICE, Value vs. Effort và kiểm soát Scope Creep.',
    ],
    diagramTitle: 'Chu trình Từ Khám phá Vấn đề đến Phạm vi MVP',
    diagramCaption:
      'Luồng chuẩn: Xác thực Pain Point -> Kiểm thử nhanh bằng Prototype -> Cắt phạm vi Must-have bằng MoSCoW -> Đóng gói MVP chạy thật theo vòng lặp Build–Measure–Learn.',
    sections: [
      {
        id: 'mvp-problem-painpoint',
        title: '1. Problem Discovery, Customer/User & Pain Point',
        keywords: ['Problem', 'Customer/User', 'Pain Point', 'Solution'],
        summary:
          'Rủi ro lớn nhất khi làm ứng dụng di động không phải là lỗi kỹ thuật mà là tốn nhiều tháng xây dựng hoàn hảo một sản phẩm không ai cần. Nguyên tắc cốt lõi là "Fall in love with the problem, not the solution": luôn xác thực vấn đề tồn tại trước khi viết mã giải pháp.',
        keyPoints: [
          'Pain Point (điểm đau) là sự ma sát, khó khăn hoặc bất tiện thực tế mà người dùng gặp phải (ví dụ: chờ đợi quá lâu, thao tác lặp lại thủ công), KHÔNG phải lỗi biên dịch hay tính năng của đối thủ.',
          'Phân biệt Customer (người ra quyết định mua/trả tiền, ví dụ nhà trường hoặc doanh nghiệp) với End User (người trực tiếp mở app sử dụng hằng ngày, ví dụ phụ huynh, sinh viên).',
          'Khi phỏng vấn khám phá (User Interview), hãy hỏi về hành vi trong quá khứ ("Lần gần nhất bạn gặp vấn đề này bạn xử lý thế nào?") thay vì câu hỏi dẫn dắt kiểu "Nếu tôi làm app này bạn có dùng không?" (dễ dính thiên kiến lịch sự).',
        ],
        callout: {
          type: 'trap',
          title: 'Bẫy phòng thi: Customer vs User',
          content:
            'Trong mô hình B2B2C (như app quản lý đưa đón học sinh), người trả tiền (Customer = nhà trường) và người thao tác hàng ngày (User = phụ huynh/tài xế) là hai đối tượng khác nhau — sản phẩm cần thỏa mãn giá trị của cả hai.',
        },
      },
      {
        id: 'mvp-vs-prototype',
        title: '2. Phân biệt Prototype, MVP và MMP',
        keywords: ['MVP', 'Prototype', 'Feature', 'Scope'],
        summary:
          'MVP (Eric Ries — Lean Startup) là phiên bản tối giản nhưng khả thi (Minimum + Viable) giúp thu về lượng tri thức đã kiểm chứng (Validated Learning) tối đa với công sức nhỏ nhất. Cần tách bạch rõ MVP với Prototype và bản thương mại hoàn chỉnh (MMP).',
        keyPoints: [
          'Prototype (nguyên mẫu) là bản mô phỏng chi phí thấp (phác thảo giấy, wireframe, Figma click-through) dùng để kiểm tra luồng UX/ý tưởng trước khi lập trình production.',
          'MVP phải chạy thật, ổn định cho tính năng lõi để người dùng thực sự sử dụng và tạo dữ liệu hành vi đo lường được trong vòng lặp Build – Measure – Learn.',
          'Minh họa "Ván trượt -> Xe đạp -> Ô tô" (Henrik Kniberg): mỗi lát cắt dọc (vertical slice) của MVP đều phải di chuyển được ngay, thay vì giao riêng lẻ "1 cái bánh xe" không dùng được.',
          'Wizard of Oz MVP / Concierge MVP cho phép mô phỏng phía sau thủ công (con người vận hành thay AI/backend phức tạp) để kiểm chứng nhu cầu thật trước khi đầu tư thuật toán đắt đỏ.',
        ],
        table: {
          caption: 'So sánh nhanh Prototype vs MVP vs MMP',
          headers: ['Tiêu chí', 'Prototype', 'MVP (Minimum Viable Product)', 'MMP (Minimum Marketable Product)'],
          rows: [
            ['Mục tiêu chính', 'Kiểm tra ý tưởng & luồng giao diện UX', 'Kiểm chứng giả thuyết giá trị & học từ người dùng thật', 'Chào bán rộng rãi, tạo doanh thu & giữ chân ổn định'],
            ['Mã nguồn Production', 'Không bắt buộc (thường là Figma/mockup)', 'Có — đủ chạy ổn định cho luồng lõi', 'Hoàn thiện cao về UI/UX, hiệu năng & độ tin cậy'],
            ['Đối tượng dùng', 'Nhóm nội bộ, vài người thử nghiệm sớm', 'Early Adopters (người dùng tiên phong)', 'Thị trường mục tiêu rộng lớn'],
          ],
        },
        callout: {
          type: 'warning',
          title: 'Cảnh giác hiểu sai về MVP',
          content:
            'MVP KHÔNG phải là bản phần mềm cắt giảm chất lượng đầy bug hay không có trải nghiệm tối thiểu. Thiếu chữ "Viable" (khả thi/dùng được), dữ liệu phản hồi sẽ bị nhiễu vì người dùng rời bỏ do lỗi thay vì do ý tưởng sai.',
        },
      },
      {
        id: 'mvp-backlog-userstory',
        title: '3. Product Backlog, User Story & Tiêu chí INVEST',
        keywords: ['Backlog', 'User Story', 'Feature'],
        summary:
          'Product Backlog là danh sách động, có sắp xếp ưu tiên chứa toàn bộ tính năng, cải tiến và sửa lỗi của sản phẩm. Các hạng mục hướng người dùng thường được viết dưới dạng User Story kèm Acceptance Criteria.',
        keyPoints: [
          'Product Backlog thuộc phạm vi toàn sản phẩm (sống động, liên tục cập nhật bởi Product Owner), khác với Sprint Backlog là tập công việc cam kết trong 1 Sprint cụ thể của nhóm phát triển.',
          'User Story chuẩn tập trung vào giá trị (Who – What – Why) chứ không áp đặt chi tiết kỹ thuật (như tên thư viện hay lược đồ bảng).',
          'Tiêu chí INVEST: Independent (Độc lập), Negotiable (Thương lượng được), Valuable (Có giá trị), Estimable (Ước lượng được), Small (Đủ nhỏ trong 1 Sprint), Testable (Kiểm thử được).',
          'Nguyên tắc DEEP cho Backlog Refinement: Detailed appropriately (mục ưu tiên cao ở đỉnh mới chi tiết), Estimated, Emergent (cập nhật liên tục), Prioritized.',
        ],
        codeBlock: {
          title: 'Mẫu User Story & Acceptance Criteria (Gherkin)',
          language: 'gherkin',
          code: `# User Story (Who - What - Why)
As a sinh viên PTIT,
I want nhận thông báo nhắc lịch thi trước 24 giờ trên điện thoại,
so that tôi không bỏ lỡ ca thi và kịp chuẩn bị tài liệu.

# Acceptance Criteria (Given - When - Then)
Given sinh viên đã đăng nhập và bật quyền thông báo
When còn đúng 24 giờ trước giờ thi môn MAD
Then ứng dụng gửi Push Notification hiển thị tên môn, phòng thi và giờ thi.`,
          note: 'Mệnh đề "so that..." giải thích lý do tồn tại (Why), giúp đội kỹ thuật và UX đề xuất giải pháp tối ưu nhất.',
        },
      },
      {
        id: 'mvp-priority-scope',
        title: '4. Ưu tiên tính năng (MoSCoW, RICE, Kano) & Kiểm soát Scope Creep',
        keywords: ['Priority', 'Scope', 'Backlog', 'MVP'],
        summary:
          'Để MVP ra mắt đúng hạn, nhóm phải phân loại Priority minh bạch và ngăn chặn Scope Creep — hiện tượng phạm vi phình to âm thầm do thêm yêu cầu ngoài kế hoạch mà không điều chỉnh thời gian hay nguồn lực.',
        keyPoints: [
          'MoSCoW: Must-have (bắt buộc cho MVP, thiếu là thất bại), Should-have (quan trọng nhưng có thể trì hoãn ngắn), Could-have (có thì tốt), Won\'t-have this time (chủ động hoãn khỏi đợt này).',
          'Value vs. Effort Matrix: ưu tiên làm trước nhóm "Quick Wins" (Giá trị cao – Công sức thấp); cân nhắc loại bỏ nhóm "Time Sinks" (Giá trị thấp – Công sức cao).',
          'RICE Score = (Reach × Impact × Confidence) / Effort giúp xếp hạng khách quan các tính năng cạnh tranh nguồn lực.',
          'User Story Mapping (Jeff Patton): xếp các hoạt động chính của người dùng theo trục ngang (xương sống) và độ ưu tiên theo trục dọc để cắt lát ngang thành phạm vi phát hành MVP hợp lý.',
        ],
        callout: {
          type: 'formula',
          title: 'Công thức RICE & Khung MoSCoW',
          content:
            'RICE = (Reach × Impact × Confidence) / Effort. Khi phát sinh yêu cầu mới giữa chừng (nguy cơ Scope Creep), phải đánh giá tác động và đưa vào Backlog ưu tiên lại hoặc đổi chéo (trade-off) thay vì âm thầm nhồi thêm vào Sprint.',
        },
      },
    ],
    examChecklist: [
      'Luôn xác thực Problem & Pain Point trước khi xây Solution.',
      'Prototype = mô phỏng kiểm chứng UX sớm; MVP = phần mềm thật tối giản chạy ổn định để học từ thị trường.',
      'User Story = As a [Who], I want [What], so that [Why — giá trị cốt lõi].',
      'Product Backlog luôn động (living) và được sắp xếp theo Priority; đánh giá bằng DEEP & INVEST.',
      'MoSCoW: chỉ đưa Must-have vào cốt lõi MVP; chống Scope Creep bằng quy trình đánh đổi phạm vi minh bạch.',
    ],
    references: [
      {
        title: 'The Scrum Guide — Product Backlog & Sprint Backlog',
        source: 'ScrumGuides.org',
        url: 'https://scrumguides.org/scrum-guide.html',
      },
      {
        title: 'User Stories & INVEST Criteria',
        source: 'Agile Alliance',
        url: 'https://www.agilealliance.org/glossary/user-stories/',
      },
      {
        title: 'Minimum Viable Product (MVP) & Lean Startup',
        source: 'Agile Alliance',
        url: 'https://www.agilealliance.org/glossary/mvp/',
      },
    ],
  },
  {
    topicId: 'MAD-ARCH',
    readingMinutes: 6,
    learningObjectives: [
      'Đánh giá đúng trade-off kỹ thuật và kinh tế giữa Native (Android/iOS) và Cross-platform (Flutter, React Native, KMP).',
      'Nắm vững kiến trúc phân tầng hiện đại: UI Layer, Logic/Domain Layer, Data Layer theo Guide to App Architecture.',
      'Hiểu sâu mẫu MVVM, Repository Pattern, Single Source of Truth (SSOT) và Unidirectional Data Flow (UDF).',
      'Áp dụng Dependency Rule (Clean Architecture), Constructor Dependency Injection và tách biệt DTO với Domain Model.',
    ],
    diagramTitle: 'Kiến trúc Phân tầng Android (MVVM + UDF + Repository + SSOT)',
    diagramCaption:
      'Dependency hướng từ ngoài vào trong; State chảy 1 chiều từ Data -> ViewModel -> UI, còn User Events chảy ngược lên ViewModel.',
    sections: [
      {
        id: 'arch-native-cross',
        title: '1. Native vs Cross-platform & Chọn Tech Stack',
        keywords: ['Native', 'Cross-platform', 'Android', 'iOS', 'Tech Stack'],
        summary:
          'Lựa chọn Tech Stack phụ thuộc vào yêu cầu hiệu năng đồ họa/phần cứng, ngân sách, tốc độ ra mắt và năng lực đội ngũ hiện có — không có công nghệ nào "tốt nhất cho mọi bài toán".',
        keyPoints: [
          'Native: Android (Kotlin + Jetpack Compose/XML) và iOS (Swift + SwiftUI/UIKit) cho hiệu năng tối đa, truy cập tức thì API phần cứng mới nhất (ARKit, Metal, BLE độ trễ thấp) nhưng cần 2 codebase riêng biệt.',
          'Flutter (Dart): tự vẽ toàn bộ pixel qua engine đồ họa Skia/Impeller nên giao diện đồng nhất 100% giữa Android và iOS.',
          'React Native (JS/TS): điều phối các thành phần UI gốc của nền tảng (Native Views) thông qua kiến trúc mới (Fabric / JSI), tận dụng tốt đội ngũ web React/TypeScript.',
          'Kotlin Multiplatform (KMP): chia sẻ phần Business Logic & Data Layer bằng Kotlin cho cả Android và iOS nhưng vẫn giữ giao diện Native thuần (Jetpack Compose / SwiftUI).',
        ],
        table: {
          caption: 'So sánh Tech Stack di động phổ biến',
          headers: ['Tiêu chí', 'Native (Kotlin / Swift)', 'Flutter', 'React Native', 'Kotlin Multiplatform'],
          rows: [
            ['Codebase', '2 codebase tách biệt', '1 codebase chung UI + Logic', '1 codebase chung UI + Logic', 'Chung Logic/Data, UI Native riêng'],
            ['Cơ chế vẽ UI', 'Native UI Toolkit gốc', 'Tự render bằng Skia/Impeller', 'Ánh xạ sang Native Views (JSI/Fabric)', 'Jetpack Compose & SwiftUI gốc'],
            ['Phù hợp nhất khi', 'Game 3D/AR, camera/BLE chuyên sâu, ngân sách lớn', 'Cần UI đồng nhất cao, ra mắt nhanh 2 nền tảng', 'Đội ngũ sẵn kinh nghiệm React/TS, cần ra MVP nhanh', 'Ứng dụng lớn muốn chuẩn UX từng OS nhưng chung logic'],
          ],
        },
        callout: {
          type: 'tip',
          title: 'Platform Channels / Native Modules',
          content:
            'Khi dùng Flutter/React Native nhưng cần SDK ngân hàng chỉ có bản Native (.aar / .xcframework), ta viết cầu nối Platform Channel / Native Module thay vì đập bỏ toàn bộ dự án sang Native.',
        },
      },
      {
        id: 'arch-layers',
        title: '2. Kiến trúc Phân tầng (UI, Logic/Domain, Data) & Separation of Concerns',
        keywords: ['Architecture', 'UI Layer', 'Logic Layer', 'Data Layer'],
        summary:
          'Nguyên tắc Separation of Concerns yêu cầu mỗi lớp chỉ giữ một trách nhiệm rõ ràng. Mọi mã nguồn nghiệp vụ, gọi mạng hay truy vấn SQLite đều phải tách khỏi Activity/Fragment/Composable.',
        keyPoints: [
          'UI Layer: gồm UI Elements (Compose/Views) và State Holders (ViewModel). Chỉ hiển thị UiState và chuyển tiếp tương tác người dùng; KHÔNG chứa truy vấn DB hay gọi API trực tiếp.',
          'Logic / Domain Layer (tùy chọn với app nhỏ, rất hữu ích với app phức tạp): chứa các UseCase / Interactor đóng gói quy tắc nghiệp vụ phức tạp hoặc dùng lại ở nhiều ViewModel; hoàn toàn thuần Kotlin/Swift không phụ thuộc framework Android/iOS.',
          'Data Layer: gồm Repository và các Data Sources (Remote API, Local Room DB, DataStore). Quản lý lưu trữ, caching, ánh xạ DTO -> Domain Model và phơi bày dữ liệu dưới dạng bất biến (immutable).',
          'Dependency Rule (Clean Architecture): lớp ngoài (UI, Data) phụ thuộc vào lớp trong (Domain Interface/Model); lớp Domain không biết gì về Retrofit, Room hay Jetpack Compose.',
        ],
      },
      {
        id: 'arch-mvvm-udf-repo',
        title: '3. MVVM, Repository Pattern, SSOT và Unidirectional Data Flow (UDF)',
        keywords: ['MVVM', 'Repository', 'Data Flow', 'Data Layer'],
        summary:
          'Google Android Developers khuyến nghị kết hợp MVVM + Repository + Unidirectional Data Flow (UDF) để kiểm soát trạng thái nhất quán, dễ kiểm thử và tránh xung đột dữ liệu giữa các màn hình.',
        keyPoints: [
          'MVVM khác MVP ở chỗ ViewModel KHÔNG giữ tham chiếu trực tiếp tới View; thay vào đó ViewModel phát ra Observable State (`StateFlow`/`LiveData`) và View chủ động quan sát.',
          'Unidirectional Data Flow (UDF): State chảy 1 chiều xuống dưới (ViewModel -> UI) và Events chảy 1 chiều lên trên (UI -> ViewModel). Luôn bọc `_uiState` (MutableStateFlow) là `private` và chỉ expose `uiState: StateFlow` read-only ra ngoài.',
          'Repository Pattern đóng vai trò lớp trừu tượng che giấu nguồn dữ liệu (API hay Cache/Room), hợp nhất và giải quyết xung đột dữ liệu.',
          'Single Source of Truth (SSOT): mỗi loại dữ liệu chỉ có một nguồn chân lý duy nhất (thường là Local Room DB trong Offline-first hoặc một Repository chung) để cập nhật ở màn hình Chi tiết tự phản ánh ngay sang màn hình Danh sách.',
        ],
        codeBlock: {
          title: 'Mẫu chuẩn MVVM + UDF với StateFlow & Repository (Kotlin)',
          language: 'kotlin',
          code: `class ProductViewModel(
    private val repository: ProductRepository // Constructor DI
) : ViewModel() {
    private val _uiState = MutableStateFlow(ProductUiState(isLoading = true))
    val uiState: StateFlow<ProductUiState> = _uiState.asStateFlow() // Read-only

    fun onRefresh() { // Event flows UP
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, errorMessage = null) }
            repository.refreshProducts() // State flows DOWN via Flow
        }
    }
}`,
          note: 'Sử dụng `.update { it.copy(...) }` tạo bản sao immutable, an toàn đa luồng và giúp StateFlow phát hiện thay đổi chính xác.',
        },
      },
    ],
    examChecklist: [
      'Native = hiệu năng & API phần cứng tối đa (2 codebase); Flutter = tự vẽ bằng Skia/Impeller; React Native = Native Views qua JSI/Fabric; KMP = chung logic, UI Native.',
      'UI Layer chỉ hiển thị State & gửi Event; tuyệt đối không đặt code gọi Retrofit/Room trong Activity/Composable.',
      'UDF: State flows DOWN (read-only StateFlow), Events flow UP; `_uiState` luôn là `private`.',
      'Repository trừu tượng hóa Remote + Local Data Source và bảo đảm Single Source of Truth (SSOT).',
      'Tách DTO (gắn JSON API) khỏi Domain Model giúp thay đổi cấu trúc API không làm vỡ UI/nghiệp vụ.',
    ],
    references: [
      {
        title: 'Guide to app architecture — UI, Domain & Data Layers',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/architecture',
      },
      {
        title: 'UI Layer & Unidirectional Data Flow (UDF)',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/architecture/ui-layer',
      },
      {
        title: 'Data Layer & Repository Pattern',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/architecture/data-layer',
      },
    ],
  },
  {
    topicId: 'MAD-TEAM',
    readingMinutes: 5,
    learningObjectives: [
      'Hiểu bản chất Git 3 vùng (Working Directory, Staging Area, Repository), Atomic Commit và `.gitignore`.',
      'Phân biệt chính xác `git fetch` vs `git pull`, Fast-Forward vs 3-Way Merge, `git rebase` vs `git merge`, `git revert` vs `git reset`.',
      'So sánh các Git Workflow phổ biến (Feature Branch, GitFlow, Trunk-Based Development) và thực hành Pull Request / Code Review hiệu quả.',
      'Thiết kế CI/CD Pipeline theo nguyên tắc Fail-Fast và phân biệt CI, Continuous Delivery và Continuous Deployment.',
    ],
    diagramTitle: 'Luồng Git Workflow, Pull Request & CI/CD Pipeline',
    diagramCaption:
      'Mỗi Feature Branch tạo PR kích hoạt CI Fail-Fast (Lint -> Unit Test -> Build -> UI Test), qua Code Review rồi gộp vào main.',
    sections: [
      {
        id: 'team-git-core',
        title: '1. Git Core: Staging, Branch, Commit, Merge & Conflict',
        keywords: ['Git', 'Branch', 'Commit', 'Merge', 'Conflict'],
        summary:
          'Git quản lý lịch sử bằng đồ thị các snapshot bất biến. Branch thực chất chỉ là con trỏ nhẹ (lightweight pointer) trỏ tới một commit, giúp tách luồng làm việc độc lập với chi phí gần như bằng 0.',
        keyPoints: [
          'Staging Area (Index) nằm giữa Working Directory và Local Repository, cho phép chọn lọc chính xác từng thay đổi logic để đóng gói thành Atomic Commit (một commit chỉ giải quyết một mục đích rõ ràng, biên dịch sạch).',
          '`.gitignore` ngăn không cho các tệp sinh tự động (`build/`, `.gradle/`, `DerivedData/`) và bí mật cục bộ (`local.properties`, `*.keystore`) bị đẩy lên kho chung.',
          '`git fetch` chỉ tải lịch sử mới từ remote về nhánh tracking (`origin/main`) mà KHÔNG sửa nhánh làm việc; `git pull` = `git fetch` + `git merge` (hoặc `--rebase`).',
          'Merge Conflict xảy ra khi hai nhánh cùng chỉnh sửa cùng một vùng dòng mã (hoặc một bên sửa, bên kia xóa tệp) tính từ tổ tiên chung; phải mở tệp xử lý vùng `<<<<<<<` / `=======` / `>>>>>>>`, kiểm thử lại rồi commit.',
        ],
        table: {
          caption: 'Phân biệt các thao tác Git hay ra thi nhất',
          headers: ['Cặp lệnh / Khái niệm', 'Cơ chế hoạt động', 'Khi nào nên dùng?'],
          rows: [
            ['Fast-Forward vs 3-Way Merge', 'FF chỉ đẩy con trỏ nhánh tiến lên khi không có nhánh rẽ; 3-Way tạo thêm Merge Commit mới', 'FF khi nhánh đích chưa có commit mới; 3-Way khi hai nhánh đã phân kỳ'],
            ['Merge vs Rebase', 'Merge giữ nguyên lịch sử rẽ nhánh; Rebase viết lại lịch sử tuyến tính với mã hash commit mới', 'Chỉ Rebase nhánh cá nhân; TUYỆT ĐỐI không rebase nhánh dùng chung (main)'],
            ['git revert vs git reset --hard', 'Revert tạo commit mới đảo ngược thay đổi (an toàn lịch sử); Reset xóa lùi con trỏ commit', 'Luôn dùng `git revert` trên nhánh `main` đã chia sẻ với nhóm'],
            ['--force vs --force-with-lease', '`--force` ghi đè mù quáng remote; `--force-with-lease` chỉ đẩy nếu remote chưa có commit mới lạ', 'Luôn ưu tiên `--force-with-lease` sau khi rebase nhánh feature cá nhân'],
          ],
        },
      },
      {
        id: 'team-workflow-pr',
        title: '2. Git Workflow, Pull Request & Code Review',
        keywords: ['Git Workflow', 'Pull Request', 'Code Review', 'Branch'],
        summary:
          'Quy trình nhánh tốt kết hợp với Pull Request nhỏ gọn giúp nhóm tích hợp liên tục, chia sẻ tri thức kỹ thuật và giữ nhánh `main` luôn ở trạng thái sẵn sàng phát hành.',
        keyPoints: [
          'GitFlow dùng nhiều nhánh dài hạn (`main`, `develop`, `release/*`, `hotfix/*`) phù hợp với chu kỳ phát hành theo phiên bản lớn; Trunk-Based Development gộp các nhánh cực ngắn (1–2 ngày) vào `main` kèm Feature Flags để tối ưu CI/CD.',
          'Branch Protection Rules khóa push trực tiếp lên `main`, yêu cầu tối thiểu 1–2 phê duyệt Code Review và mọi CI status check đều xanh.',
          'PR chất lượng: phạm vi nhỏ gọn (~200–400 dòng), mô tả rõ lý do (Why) & ảnh chụp/video UI, tự kiểm tra diff trước khi gửi.',
          'Tránh "Bikeshedding" (sa đà tranh luận tiểu tiết format/dấu ngoặc) trong Code Review bằng cách tự động hóa style với `ktlint`/`detekt`/`SwiftLint`, để con người tập trung vào logic, kiến trúc và edge cases.',
        ],
      },
      {
        id: 'team-cicd',
        title: '3. CI/CD Pipeline, Build & Test Automation',
        keywords: ['CI/CD', 'Pipeline', 'Build', 'Test'],
        summary:
          'CI/CD tự động hóa chuỗi kiểm tra và đóng gói mỗi khi có thay đổi mã nguồn, phát hiện lỗi tích hợp sớm nhất theo nguyên tắc Fail-Fast.',
        keyPoints: [
          'Continuous Integration (CI): các thành viên tích hợp mã thường xuyên (ít nhất hằng ngày) vào nhánh chung và hệ thống tự động Build + chạy Test kiểm chứng.',
          'Continuous Delivery: mọi thay đổi qua CI đều luôn sẵn sàng phát hành nhưng bước đẩy lên Production/Store cần nút xác nhận thủ công (human approval).',
          'Continuous Deployment: mọi thay đổi vượt qua toàn bộ kiểm thử tự động sẽ tự động triển khai thẳng tới người dùng cuối không cần bấm tay (khó áp dụng hoàn toàn cho mobile do bước xét duyệt của Google Play / App Store).',
          'Thứ tự Pipeline chuẩn Fail-Fast (nhanh -> chậm): Static Analysis / Lint -> Local Unit Tests -> Build APK/AAB -> UI/Integration Tests trên Emulator.',
        ],
        callout: {
          type: 'tip',
          title: 'Tối ưu tốc độ CI Mobile & Xử lý Flaky Test',
          content:
            'Bật Gradle/CocoaPods cache và chạy các bước độc lập song song để rút ngắn thời gian chờ PR. Với UI Test bị Flaky (lúc xanh lúc đỏ), cần cách ly (quarantine) và sửa nguyên nhân đồng bộ bất định thay vì bấm re-run mù quáng.',
        },
      },
    ],
    examChecklist: [
      'Staging Area chọn lọc thay đổi thành Atomic Commit; `.gitignore` chặn file build và secrets.',
      '`git fetch` chỉ tải về, `git pull` = fetch + merge; không bao giờ rebase nhánh dùng chung `main`.',
      'Hoàn tác commit lỗi đã đẩy lên `main` bằng `git revert` (không dùng `git reset --hard` + force push).',
      'Trunk-Based Development dùng nhánh ngắn + Feature Flags để giấu tính năng chưa xong.',
      'CI = tích hợp + build/test tự động; Continuous Delivery = sẵn sàng phát hành (duyệt tay); Continuous Deployment = tự động đẩy thẳng Production.',
    ],
    references: [
      {
        title: 'Pro Git Book — Branching, Merging & Rebasing',
        source: 'Git SCM',
        url: 'https://git-scm.com/book/en/v2',
      },
      {
        title: 'Continuous Integration & Trunk-Based Development',
        source: 'Martin Fowler',
        url: 'https://martinfowler.com/articles/continuousIntegration.html',
      },
      {
        title: 'About Protected Branches & Pull Requests',
        source: 'GitHub Docs',
        url: 'https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository',
      },
    ],
  },
  {
    topicId: 'MAD-UXUI',
    readingMinutes: 6,
    learningObjectives: [
      'Phân biệt UX vs UI, User Flow vs Screen Flow (Wireflow) và nguyên lý Thumb Zone trên màn hình di động.',
      'Hiểu sự khác nhau giữa Responsive UI và Adaptive UI; thuộc các mốc Material 3 Window Size Classes và đơn vị `dp`/`sp`.',
      'Thiết kế trọn vẹn 4 trạng thái UI cốt lõi (Content, Loading, Error, Empty) bằng `sealed interface` thay vì "Boolean Soup".',
      'Áp dụng đúng tiêu chuẩn Accessibility (touch target >= 48×48dp, độ tương phản màu, `contentDescription`, Dynamic Font Size).',
    ],
    diagramTitle: 'Material 3 Window Size Classes & Mô hình 4 Trạng thái UI',
    diagramCaption:
      'Giao diện thích ứng theo chiều rộng cửa sổ (Compact/Medium/Expanded) và mô hình hóa trạng thái loại trừ lẫn nhau.',
    sections: [
      {
        id: 'uxui-foundations',
        title: '1. UX vs UI, User Flow, Screen Flow & Thumb Zone',
        keywords: ['UX', 'UI', 'User Flow', 'Screen Flow'],
        summary:
          'UI (User Interface) là bề mặt trực quan nơi người dùng chạm/nhìn (màu sắc, nút bấm, typography), còn UX (User Experience) là cảm nhận tổng thể về tính dễ dùng, mạch lạc và hiệu quả xuyên suốt hành trình đạt mục tiêu.',
        keyPoints: [
          'User Flow là sơ đồ luồng logic mức khái niệm (các bước, điểm rẽ nhánh điều kiện) mô tả cách người dùng hoàn thành tác vụ (ví dụ: tìm món -> đặt hàng -> thanh toán).',
          'Screen Flow (Wireflow) gắn thêm khung giao diện/wireframe cho từng màn hình và chỉ rõ thành phần kích hoạt chuyển cảnh, kể cả các nhánh phụ (loading, lỗi, rỗng) khi bàn giao cho dev.',
          'Nguyên lý Thumb Zone: khi cầm điện thoại một tay, vùng dưới màn hình dễ chạm ngón cái nhất -> đặt Bottom Navigation và nút hành động chính (CTA) ở phía dưới, tránh đặt thao tác lặp lại cao ở góc trên cùng.',
        ],
      },
      {
        id: 'uxui-adaptive',
        title: '2. Adaptive UI, Screen Size, Orientation & Đơn vị dp/sp',
        keywords: ['Adaptive UI', 'Screen Size', 'Orientation', 'UI'],
        summary:
          'Thay vì chỉ phóng to/thu nhỏ co giãn một bố cục duy nhất (Responsive), Adaptive UI chủ động thay đổi cấu trúc điều hướng và bố cục (ví dụ 1 cột -> List-Detail 2 khung) dựa trên kích thước cửa sổ thực tế.',
        keyPoints: [
          '`dp` (density-independent pixel) đảm bảo nút bấm/khoảng cách có kích thước vật lý tương đương trên mọi mật độ màn hình (mdpi, xhdpi, xxxhdpi); `sp` (scale-independent pixel) dành riêng cho cỡ chữ để tự phóng lớn khi người dùng tăng Font Scale hệ thống.',
          'KHÔNG dùng `orientation` (Portrait/Landscape) để quyết định bố cục 1 hay 2 cột vì điện thoại xoay ngang vẫn có thể hẹp và máy tính bảng chạy Split-Screen ở chế độ dọc/ngang sẽ phá vỡ giả định. Hãy dựa vào Window Size Classes!',
          'Material Design 3 Window Size Classes (chiều rộng): Compact (< 600dp — điện thoại dọc -> Bottom Navigation), Medium (600dp–839dp — tablet nhỏ/foldable mở -> Navigation Rail), Expanded (>= 840dp — tablet ngang/desktop -> Navigation Drawer / bố cục 2 khung List-Detail).',
          'Khi xoay ngang màn hình (Landscape) với các form có bàn phím ảo, luôn bọc nội dung trong vùng cuộn (`verticalScroll` / `ScrollView`) để nút Submit không bị che khuất.',
        ],
        table: {
          caption: 'Material 3 Window Size Classes theo chiều rộng cửa sổ',
          headers: ['Size Class', 'Ngưỡng chiều rộng', 'Thiết bị điển hình', 'Mẫu điều hướng & bố cục khuyến nghị'],
          rows: [
            ['Compact', '< 600dp', '99% điện thoại dọc', 'Bottom Navigation Bar, bố cục 1 cột'],
            ['Medium', '600dp – 839dp', 'Tablet dọc, điện thoại gập mở', 'Navigation Rail, lưới 2 cột hoặc hỗ trợ 2 pane gọn'],
            ['Expanded', '>= 840dp', 'Tablet ngang, máy gập lớn, desktop', 'Permanent Navigation Drawer / Rail, bố cục List-Detail 2 khung'],
          ],
        },
      },
      {
        id: 'uxui-states',
        title: '3. Quản lý 4 Trạng thái UI: Loading, Empty, Error & Content',
        keywords: ['Loading State', 'Error State', 'Empty State', 'UX'],
        summary:
          'Mọi màn hình tải dữ liệu đều phải thiết kế đầy đủ 4 trạng thái thay vì chỉ vẽ mỗi "happy path". Mô hình hóa bằng `sealed interface` loại bỏ hoàn toàn lỗi hiển thị chồng chéo ("Boolean Soup").',
        keyPoints: [
          'Loading State: dùng Skeleton Screen / Shimmer cho danh sách có cấu trúc rõ để giảm cảm giác chờ đợi; tránh che toàn bộ danh sách đang đọc khi người dùng kéo làm mới (Pull-to-Refresh) hoặc tải thêm trang (Pagination footer).',
          'Empty State: phân biệt rỗng lần đầu (First-use -> giải thích giá trị + nút CTA tạo mới) với rỗng do tìm kiếm/lọc (No search results -> gợi ý đổi từ khóa hoặc nút "Xóa bộ lọc").',
          'Error State: thông báo ngắn gọn dễ hiểu bằng ngôn ngữ người dùng + nút hành động khôi phục ("Thử lại"). Nếu đã có dữ liệu cũ đang hiển thị mà Pull-to-Refresh lỗi, hãy giữ nguyên dữ liệu cũ và báo lỗi nhẹ qua Snackbar/Banner.',
          'Optimistic UI (như nút Like): cập nhật giao diện tức thì trước khi API phản hồi để tạo cảm giác siêu mượt, và rollback kèm thông báo nếu API thất bại.',
        ],
        codeBlock: {
          title: 'Mô hình hóa UiState loại trừ lẫn nhau bằng sealed interface',
          language: 'kotlin',
          code: `sealed interface CourseListUiState {
    data object Loading : CourseListUiState
    data object Empty : CourseListUiState
    data class Error(val message: String, val canRetry: Boolean = true) : CourseListUiState
    data class Success(val courses: List<Course>, val isRefreshing: Boolean = false) : CourseListUiState
}`,
          note: 'Tránh dùng 3 cờ độc lập `isLoading`, `isEmpty`, `errorMsg` (Boolean Soup) dễ dẫn đến trạng thái vô lý vừa xoay Loading vừa hiện Empty.',
        },
      },
      {
        id: 'uxui-a11y',
        title: '4. Khả năng Tiếp cận (Accessibility — A11y)',
        keywords: ['Accessibility', 'UI', 'UX'],
        summary:
          'Accessibility đảm bảo mọi người dùng — bao gồm người khiếm thị (dùng TalkBack/VoiceOver), người mù màu, người lớn tuổi phóng to chữ hay người thao tác một tay — đều dùng ứng dụng thuận tiện.',
        keyPoints: [
          'Kích thước vùng chạm tối thiểu (Touch Target): Android Material / WCAG khuyến nghị tối thiểu 48 × 48 dp (iOS HIG tối thiểu 44 × 44 pt), kể cả khi icon hiển thị chỉ 24dp (bù bằng padding).',
          'Screen Reader: mọi nút icon không có chữ phải có `contentDescription` (Android) / `accessibilityLabel` (iOS); còn ảnh trang trí thuần túy nên truyền `contentDescription = null` để trình đọc màn hình bỏ qua.',
          'KHÔNG chỉ dùng duy nhất màu đỏ để báo lỗi ô nhập liệu (người mù màu khó phân biệt): phải kết hợp màu sắc + icon cảnh báo + văn bản mô tả lỗi rõ ràng.',
          'Độ tương phản chữ theo WCAG 2.1 AA: tối thiểu 4.5:1 cho văn bản thường và 3:1 cho chữ lớn / thành phần UI; kiểm thử giao diện khi phóng cỡ chữ hệ thống lên 200% (`sp` + layout linh hoạt không cố định `height`).',
        ],
      },
    ],
    examChecklist: [
      'Đơn vị: `dp` cho kích thước/khoảng cách, `sp` cho cỡ chữ để tôn trọng cài đặt Font Scale.',
      'Adaptive UI căn cứ Window Size Classes (<600dp Compact, 600–839dp Medium, >=840dp Expanded), KHÔNG dựa cứng vào Portrait/Landscape.',
      '4 trạng thái bắt buộc: Loading, Empty (phân biệt lần đầu vs lọc không ra), Error (có nút Thử lại), Content; dùng `sealed interface`.',
      'Accessibility: touch target >= 48×48dp (Android) / 44×44pt (iOS), tương phản >= 4.5:1, có `contentDescription`, không chỉ dựa vào màu sắc để báo lỗi.',
    ],
    references: [
      {
        title: 'Support Different Screen Sizes & Window Size Classes',
        source: 'Android Developers',
        url: 'https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes',
      },
      {
        title: 'Make Apps More Accessible (Touch Targets & Semantics)',
        source: 'Android Developers',
        url: 'https://developer.android.com/guide/topics/ui/accessibility/apps',
      },
      {
        title: 'Human Interface Guidelines — Layout & Accessibility',
        source: 'Apple Developer',
        url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
      },
    ],
  },
];
