import type { RawQuestion } from '../../types/quiz';

export const SRC_DATA_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-DATA-01',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['SQLite', 'Database'],
    question:
      'Trong SQLite, để tính tổng toàn bộ giá trị của một cột số (ví dụ cột thành tiền trong bảng đơn hàng cục bộ), lập trình viên sử dụng nhóm thành phần SQL nào?',
    options: [
      'Mệnh đề WHERE để lọc và tự động cộng dồn toàn bộ các hàng thỏa mãn điều kiện',
      'Từ khóa DISTINCT để hợp nhất các giá trị trùng lặp thành một tổng số duy nhất',
      'Hàm tổng hợp (Aggregate function) như SUM() dùng trong SELECT',
      'Mệnh đề LIMIT để giới hạn và tính tổng các giá trị trả về từ bảng dữ liệu',
    ],
    correctIndex: 2,
    hint: 'Phân biệt giữa mệnh đề dùng để lọc/giới hạn số hàng với nhóm hàm gom nhiều hàng thành một giá trị thống kê duy nhất.',
    explanation:
      'Các hàm tổng hợp (Aggregate functions) trong SQL như SUM(), COUNT(), AVG(), MIN(), MAX() nhận nhiều hàng và tính toán trả về một giá trị tổng hợp duy nhất (như tổng cột với SUM()). Mệnh đề WHERE chỉ dùng để lọc hàng theo điều kiện, DISTINCT dùng để loại bỏ giá trị trùng lặp, còn LIMIT chỉ giới hạn số lượng hàng trả về.',
    theory:
      'Theo khóa học Introduction to SQL của Android Developers, Aggregate functions (SUM, COUNT, AVG, MIN, MAX) được dùng để tính toán thống kê trên toàn bộ giá trị của một cột hoặc từng nhóm bản ghi.',
    examTip:
      'Thấy yêu cầu tính tổng, trung bình, đếm số bản ghi trên một cột SQL -> chọn ngay Aggregate function (SUM, AVG, COUNT).',
    source: {
      name: 'Google Android Developers — Introduction to SQL',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-1/android-basics-compose-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'If you want to calculate the sum of all values for a database column, what do you use?',
    },
  },
  {
    id: 'SRC-DATA-02',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['SQLite', 'CRUD', 'Database'],
    question:
      'Khi viết câu lệnh UPDATE trong SQLite để cập nhật giá trị mới cho các cột của bản ghi cục bộ, mệnh đề nào được dùng để gán giá trị mới cho từng cột?',
    options: [
      'Mệnh đề SET để gán giá trị mới cho từng cột đích trong câu lệnh UPDATE',
      'Mệnh đề WHERE để xác định giá trị mới cần ghi vào các cột đích của bảng',
      'Mệnh đề ASSIGN để ánh xạ từng tên cột với giá trị cập nhật mới tương ứng',
      'Mệnh đề LIKE để đối chiếu mẫu chuỗi và thay thế trực tiếp nội dung cột',
    ],
    correctIndex: 0,
    hint: 'Nhớ lại khung cú pháp chuẩn của lệnh UPDATE: sau tên bảng cần từ khóa nào để liệt kê các cặp cột = giá trị mới trước khi lọc điều kiện?',
    explanation:
      'Cú pháp chuẩn của câu lệnh cập nhật dữ liệu trong SQL là UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition, trong đó mệnh đề SET dùng để gán giá trị mới cho các cột. Mệnh đề WHERE chỉ lọc những hàng bị tác động, LIKE dùng so khớp mẫu chuỗi trong điều kiện lọc, còn ASSIGN không phải là từ khóa chuẩn trong SQLite.',
    theory:
      'Câu lệnh UPDATE thuộc nhóm thao tác sửa dữ liệu (CRUD), luôn sử dụng mệnh đề SET để xác định các cặp cột-giá trị mới và thường đi kèm WHERE để giới hạn phạm vi hàng bị cập nhật.',
    examTip:
      'Nhớ khung cú pháp UPDATE chuẩn: UPDATE <bảng> SET <cột> = <giá_trị> WHERE <điều_kiện>; thiếu WHERE sẽ cập nhật toàn bộ bảng.',
    source: {
      name: 'Google Android Developers — Introduction to SQL',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-1/android-basics-compose-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'An UPDATE statement uses a ___ clause to assign values for columns.',
    },
  },
  {
    id: 'SRC-DATA-03',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['CRUD', 'Database', 'SQLite'],
    question:
      'Trong thiết kế tầng lưu trữ cơ sở dữ liệu quan hệ (SQL/SQLite), thuật ngữ viết tắt CRUD đại diện chính xác cho bốn thao tác nền tảng nào?',
    options: [
      'CREATE, ROW, UNION và DROP tương ứng với khởi tạo, nối và xóa bỏ lược đồ bảng',
      'COPY, ROW, UPDATE và DISPLAY phục vụ sao chép dữ liệu và trình bày kết quả truy vấn',
      'COLUMNS, ROWS, UNION và DELETE mô tả cấu trúc lưu trữ và hợp nhất các tập dữ liệu',
      'CREATE, READ, UPDATE và DELETE tương ứng bốn thao tác dữ liệu cơ bản',
    ],
    correctIndex: 3,
    hint: 'Liên hệ bốn thao tác cốt lõi của vòng đời một bản ghi với bốn câu lệnh SQL tương ứng là INSERT, SELECT, UPDATE và DELETE.',
    explanation:
      'CRUD là viết tắt của bốn thao tác dữ liệu cốt lõi trên mọi cơ sở dữ liệu: Create (tạo mới bằng INSERT), Read (đọc dữ liệu bằng SELECT), Update (cập nhật bằng UPDATE) và Delete (xóa bản ghi bằng DELETE). Các phương án ghép ROW, UNION, DROP hay DISPLAY đều là các khái niệm cấu trúc hoặc toán tử SQL khác, không phải định nghĩa chuẩn của CRUD.',
    theory:
      'Bốn thao tác CRUD (Create, Read, Update, Delete) tạo thành vòng đời cơ bản của bản ghi dữ liệu, ánh xạ trực tiếp sang các lệnh SQL INSERT, SELECT, UPDATE, DELETE trong SQLite và Room.',
    examTip:
      'Ánh xạ nhanh CRUD sang SQL: C = INSERT, R = SELECT, U = UPDATE, D = DELETE.',
    source: {
      name: 'freeCodeCamp Developer Quiz — SQL',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/sql-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'In SQL, what does CRUD stand for?',
    },
  },
  {
    id: 'SRC-DATA-04',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Room', 'CRUD', 'Database'],
    question:
      'Trong thư viện Jetpack Room của Android, mục đích kiến trúc cốt lõi của thành phần DAO (Data Access Object) là gì?',
    options: [
      'Lưu giữ trực tiếp tham chiếu tới các ViewModel và vòng đời của toàn bộ màn hình giao diện',
      'Định nghĩa các hàm ánh xạ sang câu lệnh SQL như SELECT, INSERT, UPDATE, DELETE',
      'Cung cấp phương thức factory chuyên biệt để khởi tạo tệp cơ sở dữ liệu vật lý trên ổ đĩa',
      'Tạo mới một thể hiện RoomDatabase độc lập mỗi khi người dùng thực hiện một truy vấn đọc',
    ],
    correctIndex: 1,
    hint: 'Trong kiến trúc ba thành phần của Room (Entity, DAO, RoomDatabase), thành phần nào đứng giữa để trừu tượng hóa các lệnh truy vấn SQL?',
    explanation:
      'DAO (Data Access Object) trong Room đóng vai trò cầu nối trừu tượng hóa truy cập dữ liệu: lập trình viên khai báo các phương thức kèm chú thích @Query, @Insert, @Update, @Delete và Room sẽ sinh mã thực thi SQL tương ứng lúc biên dịch. DAO không nắm giữ ViewModel, cũng không chịu trách nhiệm khởi tạo thể hiện RoomDatabase.',
    theory:
      'Theo tài liệu Jetpack Room của Google Android Developers, DAO cô lập tầng truy vấn SQL khỏi logic nghiệp vụ bằng cách ánh xạ các hàm giao diện sang những thao tác CRUD an toàn kiểu dữ liệu.',
    examTip:
      'Phân biệt rạch ròi vai trò trong Room: Entity = bảng, DAO = hàm ánh xạ lệnh SQL/CRUD, RoomDatabase = khởi tạo DB và cấp phát DAO.',
    source: {
      name: 'Google Android Developers — Use Room for data persistence',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-2/android-basics-compose-unit-6-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'The purpose of the DAO is to:',
    },
  },
  {
    id: 'SRC-DATA-05',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Room', 'Database', 'Local Storage'],
    question:
      'Trong kiến trúc lưu trữ cục bộ bằng Room, lớp trừu tượng kế thừa từ RoomDatabase đảm nhận trách nhiệm chính nào sau đây?',
    options: [
      'Khởi tạo thể hiện cơ sở dữ liệu và cung cấp quyền truy cập tới các DAO',
      'Đại diện cho từng bảng dữ liệu riêng lẻ với đầy đủ các cột và ràng buộc khóa chính',
      'Trực tiếp định nghĩa từng câu lệnh SELECT có tham số để lọc bản ghi cho từng màn hình',
      'Cung cấp dữ liệu trực tiếp cho các thành phần UI mà không cần đi qua Repository hay ViewModel',
    ],
    correctIndex: 0,
    hint: 'Phân tách trách nhiệm giữa ba lớp của Room: mô tả cấu trúc bảng, định nghĩa câu lệnh truy vấn, và giữ kết nối CSDL cùng danh sách bảng.',
    explanation:
      'Lớp kế thừa RoomDatabase (được đánh dấu @Database) là điểm truy cập trung tâm tới kết nối SQLite bên dưới: nó liệt kê các @Entity, quản lý số version lược đồ, khởi tạo thể hiện CSDL (thường theo mẫu Singleton) và trả về các đối tượng DAO. Việc mô tả bảng thuộc về @Entity, viết câu lệnh SELECT thuộc về @Dao, còn cung cấp trạng thái cho UI thuộc về ViewModel.',
    theory:
      'Lớp RoomDatabase là thành phần cấu hình trung tâm của Room, quản lý vòng đời kết nối tệp cơ sở dữ liệu cục bộ và cung cấp các phương thức trừu tượng để lấy đối tượng DAO.',
    examTip:
      'Nhớ nhiệm vụ của lớp kế thừa RoomDatabase: khởi tạo DB (databaseBuilder) + giữ metadata @Database + cấp phát DAO.',
    source: {
      name: 'Google Android Developers — Use Room for data persistence',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-2/android-basics-compose-unit-6-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The Database class, inheriting from the RoomDatabase class, is responsible for ___.',
    },
  },
  {
    id: 'SRC-DATA-06',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Preferences', 'Key-Value', 'Local Storage'],
    question:
      'Jetpack DataStore cung cấp chính xác hai hiện thực (implementations) chính thức nào để lưu trữ dữ liệu cấu hình và đối tượng gọn nhẹ trên thiết bị Android?',
    options: [
      'Room DataStore (lưu bảng quan hệ) và SQLite DataStore (lưu câu truy vấn biên dịch sẵn)',
      'SharedPreferences DataStore (lưu tệp XML) và Cache DataStore (lưu đối tượng tạm trên RAM)',
      'Preferences DataStore (lưu Key-Value không lược đồ) và Proto DataStore (lưu đối tượng có lược đồ Protobuf)',
      'JSON DataStore (lưu tài liệu lồng nhau) và XML DataStore (đồng bộ tệp cấu hình lên bộ nhớ ngoài)',
    ],
    correctIndex: 2,
    hint: 'Jetpack DataStore được thiết kế với hai lựa chọn tương ứng hai nhu cầu: lưu cặp khóa-giá trị đơn giản và lưu đối tượng kiểu mạnh có lược đồ.',
    explanation:
      'Jetpack DataStore gồm đúng hai hiện thực chính thức: Preferences DataStore lưu và truy xuất dữ liệu bằng khóa (Key-Value) mà không cần định nghĩa lược đồ trước, còn Proto DataStore dùng Protocol Buffers để định nghĩa lược đồ cố định và đảm bảo an toàn kiểu (type safety). Room và SQLite là giải pháp cơ sở dữ liệu quan hệ riêng biệt, không phải hiện thực của DataStore.',
    theory:
      'Google Android Developers chia Jetpack DataStore thành hai nhánh: Preferences DataStore cho cấu hình Key-Value đơn giản và Proto DataStore cho dữ liệu có cấu trúc nhỏ cần kiểm tra kiểu chặt chẽ.',
    examTip:
      'Thuộc lòng cặp đôi Jetpack DataStore: Preferences DataStore (Key-Value, không schema) và Proto DataStore (Protobuf, có schema & type-safe).',
    source: {
      name: 'Google Android Developers — Store and access data using keys with DataStore',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-3/android-basics-compose-unit-6-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'The implementations of DataStore are:',
    },
  },
  {
    id: 'SRC-DATA-07',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Preferences', 'Key-Value', 'Local Storage'],
    question:
      'Khi sử dụng Preferences DataStore trong Kotlin để thay đổi giá trị của một khóa cài đặt một cách nguyên tử và bất đồng bộ, lập trình viên gọi hàm nào?',
    options: [
      'preferencesDataStore() để khởi tạo delegate và ghi đè trực tiếp toàn bộ tệp cấu hình cục bộ',
      'edit() bên trong coroutine để cập nhật các khóa trong MutablePreferences',
      'updatePreferences() để đồng bộ ngay lập tức mọi thay đổi cấu hình trên Main Thread',
      'map() để biến đổi luồng dữ liệu và ghi trực tiếp giá trị mới xuống tệp lưu trữ đĩa',
    ],
    correctIndex: 1,
    hint: 'Phân biệt property delegate dùng lúc khởi tạo, toán tử biến đổi Flow khi đọc, và hàm suspend thực hiện giao dịch ghi nguyên tử.',
    explanation:
      'Preferences DataStore cung cấp hàm suspend edit { preferences -> ... } để cập nhật dữ liệu dạng giao dịch nguyên tử (transactional) ngoài Main Thread. Hàm preferencesDataStore() chỉ là property delegate dùng để tạo thể hiện DataStore, map() dùng để biến đổi Flow khi đọc dữ liệu, còn updatePreferences() không phải API chuẩn của Preferences DataStore.',
    theory:
      'Mọi thao tác ghi vào Preferences DataStore đều thực hiện qua hàm suspend edit(), đảm bảo toàn bộ khối cập nhật trong lambda được ghi xuống đĩa như một giao dịch nguyên tử duy nhất.',
    examTip:
      'Trong Preferences DataStore: đọc dùng `dataStore.data.map { ... }`, ghi/cập nhật luôn dùng `dataStore.edit { ... }`.',
    source: {
      name: 'Google Android Developers — Store and access data using keys with DataStore',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-3/android-basics-compose-unit-6-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'Which function does DataStore provide to modify the DataStore?',
    },
  },
  {
    id: 'SRC-DATA-08',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'Database', 'CRUD'],
    question:
      'Bảng cục bộ email gồm các cột id, sender và folder. Câu lệnh SELECT nào dưới đây trả về đúng số lượng địa chỉ người gửi duy nhất (không trùng lặp) của các thư nằm trong thư mục spam?',
    options: [
      "SELECT COUNT(DISTINCT folder) FROM email WHERE spam != sender;",
      "SELECT DISTINCT COUNT(sender) FROM email WHERE folder = 'spam';",
      "SELECT DISTINCT COUNT('spam') FROM email WHERE sender = folder;",
      "SELECT COUNT(DISTINCT sender) FROM email WHERE folder = 'spam';",
    ],
    correctIndex: 3,
    hint: 'Để ý vị trí đặt từ khóa loại trùng lặp: loại trùng trên kết quả đếm đơn lẻ khác hoàn toàn với loại trùng trước khi đếm cột người gửi.',
    explanation:
      'Để đếm số giá trị khác nhau của cột sender sau khi lọc folder = \'spam\', từ khóa DISTINCT phải đặt ngay bên trong hàm tổng hợp COUNT(DISTINCT sender). Cách viết SELECT DISTINCT COUNT(sender) chỉ loại trùng trên kết quả đếm đơn (vốn chỉ có 1 hàng) nên vẫn đếm cả các địa chỉ gửi trùng lặp; hai phương án còn lại đặt sai điều kiện lọc và cột cần đếm.',
    theory:
      'Trong SQLite, từ khóa DISTINCT có thể đặt bên trong hàm tổng hợp như COUNT(DISTINCT column) để loại bỏ các bản ghi trùng lặp trước khi thực hiện phép đếm.',
    examTip:
      'Cẩn thận vị trí DISTINCT: `COUNT(DISTINCT col)` đếm giá trị duy nhất; `SELECT DISTINCT COUNT(col)` là bẫy vì COUNT chỉ trả về 1 số.',
    source: {
      name: 'Google Android Developers — Introduction to SQL',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-1/android-basics-compose-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which SELECT statement returns the number of unique email addresses for messages in the spam folder?',
    },
  },
  {
    id: 'SRC-DATA-09',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'Database'],
    question:
      'Khi kết hợp nhiều mệnh đề trong cùng một câu truy vấn SELECT trên SQLite/Room, thứ tự viết nào dưới đây đúng chuẩn cú pháp SQL?',
    options: [
      'WHERE -> GROUP BY -> ORDER BY -> LIMIT',
      'WHERE -> LIMIT -> ORDER BY -> GROUP BY',
      'WHERE -> LIMIT -> GROUP BY -> ORDER BY',
      'WHERE -> ORDER BY -> GROUP BY -> LIMIT',
    ],
    correctIndex: 0,
    hint: 'Hình dung luồng xử lý dữ liệu trong truy vấn: lọc hàng thô trước, gom nhóm tiếp theo, sắp xếp kết quả rồi mới cắt giới hạn số dòng.',
    explanation:
      'Cú pháp chuẩn của câu lệnh SELECT trong SQLite yêu cầu lọc bản ghi bằng WHERE trước, sau đó gom nhóm bằng GROUP BY, tiếp theo sắp xếp kết quả bằng ORDER BY (mặc định tăng dần ASC) và cuối cùng mới giới hạn số lượng hàng trả về bằng LIMIT. Đặt ORDER BY trước GROUP BY hoặc đặt LIMIT lên giữa câu lệnh đều gây lỗi cú pháp biên dịch ngay lập tức.',
    theory:
      'Thứ tự cú pháp chuẩn của mệnh đề trong SELECT (SQLite/SQL) là SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT.',
    examTip:
      'Mẹo nhớ thứ tự mệnh đề SELECT: Lọc (WHERE) -> Gom nhóm (GROUP BY) -> Sắp xếp (ORDER BY) -> Cắt trang (LIMIT).',
    source: {
      name: 'Google Android Developers — Introduction to SQL, Room, and Flow',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-5-pathway-1/android-basics-kotlin-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which order of clauses in a SELECT statement is correct?',
    },
  },
  {
    id: 'SRC-DATA-10',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Room', 'Database', 'CRUD'],
    question:
      'Phát biểu nào sau đây là SAI khi nói về chú thích @Query trong Room DAO?',
    options: [
      'Chú thích @Query được gắn trực tiếp trên các phương thức khai báo trong giao diện DAO',
      'Chú thích @Query cho phép truyền tham số của hàm Kotlin vào câu lệnh SQL bằng dấu hai chấm ở trước tên tham số',
      'Chú thích @Query chỉ có thể được sử dụng với các hàm đánh dấu từ khóa suspend',
      'Chú thích @Query thường được dùng để ánh xạ các câu truy vấn SELECT và được Room kiểm tra cú pháp lúc biên dịch',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ tới các truy vấn Room trả về kiểu luồng quan sát liên tục như Flow hoặc LiveData: liệu chúng có bắt buộc dùng từ khóa suspend không?',
    explanation:
      'Phát biểu cho rằng @Query chỉ dùng được với hàm suspend là sai: trên thực tế, các hàm @Query trả về kiểu quan sát phản ứng như Flow<T> hoặc LiveData<T> KHÔNG cần và không nên gắn từ khóa suspend, vì Room tự thực thi truy vấn trên luồng nền và phát dữ liệu bất đồng bộ. Ba phát biểu còn lại đều đúng chuẩn tài liệu Room.',
    theory:
      'Trong Room DAO, @Query hỗ trợ cả truy vấn một lần (thường dùng suspend fun) lẫn truy vấn quan sát liên tục trả về Flow<T>/LiveData<T> mà không yêu cầu từ khóa suspend.',
    examTip:
      'Gặp nhận định tuyệt đối như "@Query chỉ dùng được với suspend fun" -> sai ngay, vì `@Query` trả về `Flow<T>` không dùng `suspend`.',
    source: {
      name: 'Google Android Developers — Use Room for data persistence',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-2/android-basics-compose-unit-6-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following statements is not true about the @Query annotation?',
    },
  },
  {
    id: 'SRC-DATA-11',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Room', 'Database', 'SQLite'],
    question:
      'Khi khai báo khóa chính (@PrimaryKey) cho một lớp @Entity trong Jetpack Room, nhận định nào sau đây là KHÔNG ĐÚNG?',
    options: [
      'Khóa chính được dùng để định danh duy nhất từng bản ghi lưu trong bảng cơ sở dữ liệu',
      'Room mặc định tự động sinh giá trị khóa chính tăng dần cho mọi Entity mà không cần cấu hình thêm',
      'Khóa chính đại diện cho thực thể dữ liệu trong suốt thời gian bản ghi đó tồn tại trong bảng',
      'Sau khi bản ghi được gán khóa chính để định danh, ứng dụng không nên thay đổi tùy tiện giá trị khóa chính đó',
    ],
    correctIndex: 1,
    hint: 'Kiểm tra giá trị mặc định của thuộc tính autoGenerate khi chỉ viết @PrimaryKey mà không truyền tham số cấu hình nào thêm.',
    explanation:
      'Mặc định trong Room, thuộc tính autoGenerate của @PrimaryKey có giá trị là false, nên Room KHÔNG tự sinh khóa chính tăng dần trừ khi lập trình viên khai báo tường minh @PrimaryKey(autoGenerate = true). Các phát biểu về tính duy nhất, vai trò đại diện thực thể và sự ổn định của khóa chính đều chính xác.',
    theory:
      'Trong Room @Entity, khóa chính xác định duy nhất từng hàng và không tự động tăng theo mặc định; lập trình viên phải chủ động truyền autoGenerate = true khi muốn SQLite tự cấp phát ID.',
    examTip:
      'Kiểm tra kỹ `@PrimaryKey`: mặc định `autoGenerate = false`; muốn tự tăng phải viết rõ `@PrimaryKey(autoGenerate = true)`.',
    source: {
      name: 'Google Android Developers — Use Room for data persistence',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-2/android-basics-compose-unit-6-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following statement is not true about the primary key:',
    },
  },
  {
    id: 'SRC-DATA-12',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Preferences', 'Key-Value', 'Local Storage'],
    question:
      'Khi đọc dữ liệu cấu hình dạng Flow từ Preferences DataStore trong đoạn mã dưới đây, loại ngoại lệ nào có thể phát sinh từ thao tác đọc tệp đĩa cần được kiểm tra tại vị trí /* ??? */ trong toán tử catch?',
    codeSnippet: `val isDarkModeFlow: Flow<Boolean> = dataStore.data
    .catch { exception ->
        if (exception is /* ??? */) {
            emit(emptyPreferences())
        } else {
            throw exception
        }
    }
    .map { prefs -> prefs[DARK_MODE_KEY] ?: false }`,
    options: [
      'IllegalArgumentException do đặt sai tên khóa khi ánh xạ kiểu dữ liệu trong Preferences',
      'IllegalStateException do gọi toán tử map() trước khi khởi tạo xong vòng đời ViewModel',
      'NumberFormatException do bộ đọc tệp luôn ép mọi giá trị lưu trữ sang kiểu số nguyên',
      'IOException khi phát sinh lỗi đọc dữ liệu từ tệp lưu trữ trên thiết bị',
    ],
    correctIndex: 3,
    hint: 'DataStore đọc dữ liệu trực tiếp từ tệp vật lý trên đĩa, nên khi tệp gặp sự cố truy xuất đầu vào/đầu ra thì lớp ngoại lệ đặc thù nào sẽ xuất hiện?',
    explanation:
      'Vì DataStore đọc dữ liệu trực tiếp từ tệp lưu trữ trên đĩa, lỗi I/O (như tệp bị hỏng hoặc không thể đọc) sẽ ném IOException vào luồng Flow. Tài liệu Android khuyến nghị dùng toán tử .catch để kiểm tra nếu là IOException thì ghi log và emit(emptyPreferences()), còn các ngoại lệ khác (như lỗi logic lập trình) thì ném lại để phát hiện sớm.',
    theory:
      'Khác với SharedPreferences dễ nuốt hoặc ném lỗi phân tích khó lường lúc runtime, Preferences DataStore báo lỗi đọc đĩa rõ ràng qua IOException trên Flow để ứng dụng chủ động khôi phục bằng emptyPreferences().',
    examTip:
      'Mẫu chuẩn đọc DataStore: `.catch { if (it is IOException) emit(emptyPreferences()) else throw it }` trước `.map { ... }`.',
    source: {
      name: 'Google Android Developers — Store and access data using keys with DataStore',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-3/android-basics-compose-unit-6-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which exception can occur when you attempt to read from a Preferences DataStore?',
    },
  },
  {
    id: 'SRC-DATA-13',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'Database', 'Static Data'],
    question:
      'Trong cơ sở dữ liệu cục bộ có bảng đơn hàng liên kết tới bảng danh mục tĩnh (Static Data như danh mục tỉnh/thành hoặc loại sản phẩm), ràng buộc FOREIGN KEY được dùng để làm gì?',
    options: [
      'Đảm bảo cột dữ liệu chỉ được phép chứa các giá trị số nguyên dương liên tiếp nhau không gián đoạn',
      'Bắt buộc mọi giá trị trong cột khóa ngoại phải hoàn toàn khác nhau và không bao giờ được trùng lặp',
      'Tạo liên kết toàn vẹn giữa hai bảng bằng cách tham chiếu tới khóa chính của bảng khác',
      'Cho phép cột khóa ngoại tự động bỏ qua kiểm tra giá trị khi bảng danh mục bị xóa mất bản ghi gốc',
    ],
    correctIndex: 2,
    hint: 'Đặt câu hỏi về mối quan hệ cha-con giữa bảng đơn hàng và bảng danh mục: ràng buộc nào ngăn lưu mã danh mục không tồn tại?',
    explanation:
      'Ràng buộc FOREIGN KEY liên kết một cột trong bảng con với PRIMARY KEY (hoặc cột UNIQUE) của bảng cha, qua đó duy trì tính toàn vẹn tham chiếu (không thể lưu mã danh mục không tồn tại). Nhiều đơn hàng có thể cùng tham chiếu một mã danh mục tĩnh nên khóa ngoại không bắt buộc duy nhất; nó cũng không giới hạn chỉ lưu số nguyên.',
    theory:
      'FOREIGN KEY thiết lập liên kết giữa các bảng quan hệ thông qua khóa chính của bảng được tham chiếu, bảo vệ tính nhất quán giữa dữ liệu nghiệp vụ và các bảng tham chiếu tĩnh.',
    examTip:
      'Nhớ cặp định nghĩa: PRIMARY KEY = định danh duy nhất hàng trong bảng; FOREIGN KEY = tham chiếu khóa chính bảng khác để đảm bảo toàn vẹn liên kết.',
    source: {
      name: 'freeCodeCamp Developer Quiz — SQL',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/sql-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is a FOREIGN KEY constraint used for in SQL?',
    },
  },
  {
    id: 'SRC-DATA-14',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Cache', 'Cache Invalidation', 'Static Data'],
    question:
      'Theo đặc tả HTTP Caching trên MDN, khi ứng dụng di động tải các gói Static Data hoặc tài nguyên đã gắn mã phiên bản bất biến trong URL (ví dụ /static/v4/cities.json), tổ hợp chỉ thị Cache-Control nào cho phép lưu cache dài hạn mà không cần gửi yêu cầu xác thực thừa?',
    options: [
      'Cache-Control: public, max-age=31536000, immutable — lưu dài hạn và không cần xác thực lại',
      'Cache-Control: no-store — buộc lớp HTTP client lưu bản sao dài hạn xuống ổ đĩa nhưng không gửi lên proxy',
      'Cache-Control: no-cache — cho phép dùng ngay bản cache cục bộ suốt một năm mà tuyệt đối không hỏi máy chủ',
      'Cache-Control: max-age=0, must-revalidate — cấm mọi bộ nhớ đệm lưu giữ tài nguyên dù URL đã gắn phiên bản cố định',
    ],
    correctIndex: 0,
    hint: 'Với URL đã gắn mã phiên bản bất biến, hãy phân biệt chỉ thị cấm lưu hoàn toàn, chỉ thị buộc hỏi lại server, và chỉ thị tin cậy dài hạn.',
    explanation:
      'Với tài nguyên tĩnh có đánh phiên bản URL (cache busting), max-age dài kết hợp immutable báo cho client biết nội dung tại URL đó không đổi trong suốt vòng đời tươi (freshness lifetime), tránh cả các yêu cầu revalidation thừa. Ngược lại, no-store cấm lưu vào bất kỳ cache nào, còn no-cache vẫn cho phép lưu nhưng bắt buộc xác thực lại với máy chủ gốc trước mỗi lần tái sử dụng.',
    theory:
      'Theo MDN HTTP Caching, tài nguyên tĩnh có URL gắn phiên bản nên dùng max-age dài kèm immutable; trong khi no-cache yêu cầu xác thực lại trước khi dùng và no-store cấm lưu trữ hoàn toàn.',
    examTip:
      'Phân biệt bẫy kinh điển của HTTP Cache-Control: `no-cache` = vẫn lưu nhưng phải revalidate; `no-store` = tuyệt đối không lưu cache.',
    source: {
      name: 'MDN Web Docs — HTTP Caching',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-DATA-15',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Offline Data', 'Local Storage', 'Cache'],
    question:
      'Theo hướng dẫn kiến trúc Offline-First của Android Developers, đâu là điểm khác biệt cốt lõi giữa mô hình đồng bộ Pull-based và Push-based khi cập nhật dữ liệu cục bộ từ máy chủ?',
    options: [
      'Pull-based buộc client mở kết nối WebSocket liên tục với server, còn Push-based dùng lịch polling cố định định kỳ',
      'Pull-based để ứng dụng chủ động kéo dữ liệu theo nhu cầu, còn Push-based để server đẩy tín hiệu (FCM) kích hoạt đồng bộ',
      'Pull-based lưu tạm toàn bộ bản ghi trên bộ nhớ RAM, còn Push-based bắt buộc lưu trữ bằng SharedPreferences thay cho Room',
      'Pull-based luôn tiết kiệm băng thông hơn Push-based ngay cả khi dữ liệu ít đổi và client kiểm tra lặp lại liên tục',
    ],
    correctIndex: 1,
    hint: 'Chú ý hướng khởi phát đồng bộ: bên nào chủ động mở yêu cầu trước — ứng dụng tự kéo theo sự kiện hay máy chủ gửi tín hiệu đánh thức?',
    explanation:
      'Trong Pull-based synchronization, client chủ động khởi tạo yêu cầu tải dữ liệu mới (ví dụ lúc khởi động app hoặc người dùng mở màn hình), phù hợp với dữ liệu có tần suất thay đổi thấp đến trung bình. Trong Push-based synchronization, máy chủ chủ động gửi tín hiệu đẩy (như Firebase Cloud Messaging data message) để báo client biết có dữ liệu mới cần đồng bộ, giảm gọi mạng thừa khi dữ liệu ít thay đổi.',
    theory:
      'Android Offline-First phân biệt hai chiến lược đồng bộ đọc: Pull-based (client chủ động kéo theo sự kiện/lịch) và Push-based (server gửi tín hiệu kích hoạt client đồng bộ đúng lúc dữ liệu đổi).',
    examTip:
      'Pull-based = Client tự kéo khi mở app/màn hình; Push-based = Server đẩy tín hiệu (FCM) đánh thức đồng bộ ngay khi có thay đổi.',
    source: {
      name: 'Google Android Developers — Build an offline-first app',
      url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DATA-16',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Room', 'Database', 'Local Storage'],
    question:
      'Quan sát mẫu khởi tạo Singleton cho RoomDatabase dưới đây. Vì sao Android Developers yêu cầu bọc khối khởi tạo cơ sở dữ liệu bên trong hàm synchronized(this)?',
    codeSnippet: `companion object {
    @Volatile
    private var INSTANCE: AppDatabase? = null

    fun getDatabase(context: Context): AppDatabase {
        return INSTANCE ?: synchronized(this) {
            INSTANCE ?: Room.databaseBuilder(
                context.applicationContext,
                AppDatabase::class.java,
                "app_database"
            ).build().also { INSTANCE = it }
        }
    }
}`,
    options: [
      'Cho phép mỗi luồng nền tạo ra một kết nối RoomDatabase riêng biệt nhằm tăng gấp đôi tốc độ đọc đồng thời',
      'Ép toàn bộ các phương thức truy vấn DAO sau đó phải chạy tuần tự đồng bộ ngay trên Main Thread của ứng dụng',
      'Tự động đồng bộ hóa và sao lưu tệp cơ sở dữ liệu lên bộ nhớ đám mây ngay sau khi gọi phương thức build()',
      'Đảm bảo tại một thời điểm chỉ một luồng đi vào khối khởi tạo, tránh race condition tạo nhiều thể hiện RoomDatabase',
    ],
    correctIndex: 3,
    hint: 'Hãy hình dung tình huống hai luồng nền cùng gọi getDatabase() vào đúng thời điểm INSTANCE đang null trong mẫu Singleton.',
    explanation:
      'Mỗi thể hiện RoomDatabase giữ kết nối SQLite và tiêu tốn nhiều tài nguyên hệ thống, vì vậy ứng dụng chỉ nên duy trì một thể hiện duy nhất (Singleton). Nếu nhiều luồng gọi getDatabase() cùng lúc khi INSTANCE đang null, synchronized(this) kết hợp @Volatile (double-checked locking) đảm bảo chỉ một luồng tạo DB và các luồng khác tái sử dụng thể hiện đó, tránh race condition.',
    theory:
      'Sử dụng mẫu Singleton an toàn đa luồng với @Volatile và synchronized() khi khởi tạo RoomDatabase giúp phòng tránh race condition và đảm bảo chỉ tồn tại một thể hiện kết nối DB duy nhất trong tiến trình.',
    examTip:
      'Thấy `synchronized(this)` + `@Volatile` trong `RoomDatabase.getDatabase()` -> mục đích luôn là chống race condition và giữ đúng 1 thể hiện Singleton.',
    source: {
      name: 'Google Android Developers — Use Room for data persistence',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-2/android-basics-compose-unit-6-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Why do you need to use the synchronized() function when you create the database?',
    },
  },
  {
    id: 'SRC-DATA-17',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['SQLite', 'Database', 'CRUD'],
    question:
      'Xét câu lệnh truy vấn tìm kiếm danh bạ cục bộ trong SQLite dưới đây. Nhận định nào mô tả CHÍNH XÁC tập kết quả mà câu lệnh này trả về?',
    codeSnippet: `SELECT * FROM contacts WHERE name LIKE '%Milton';`,
    options: [
      'Trả về các hàng có cột name KẾT THÚC bằng Milton (ví dụ: "John Milton")',
      'Trả về tất cả các hàng có giá trị cột name BẮT ĐẦU bằng chuỗi Milton (ví dụ: "Milton Bradley")',
      'Chỉ trả về các hàng có chính xác một ký tự đơn lẻ duy nhất đứng ngay trước chuỗi Milton',
      'Trả về lỗi cú pháp vì ký tự đại diện % chỉ được phép xuất hiện ở cuối chuỗi mẫu trong SQLite',
    ],
    correctIndex: 0,
    hint: 'Trong toán tử LIKE, dấu % đại diện cho chuỗi độ dài bất kỳ còn dấu _ đại diện đúng một ký tự; hãy quan sát dấu % đứng trước hay sau chuỗi mẫu.',
    explanation:
      'Trong SQLite LIKE, ký tự % đại diện cho không, một hoặc nhiều ký tự bất kỳ, còn dấu gạch dưới _ đại diện cho đúng một ký tự. Do % nằm ở phía trước (\'%Milton\'), truy vấn chỉ khớp các chuỗi kết thúc bằng "Milton" (chứ không phải bắt đầu bằng "Milton" — muốn bắt đầu phải dùng \'Milton%\', chứa ở bất kỳ đâu dùng \'%Milton%\', và đúng 1 ký tự phía trước dùng \'_Milton\').',
    theory:
      'Toán tử LIKE trong SQLite dùng ký tự đại diện % (0 hoặc nhiều ký tự) và _ (đúng 1 ký tự); vị trí đặt % quyết định khớp tiền tố (abc%), hậu tố (%abc) hay chuỗi con (%abc%).',
    examTip:
      'Đọc kỹ vị trí dấu `%`: `%abc` = kết thúc bằng `abc`; `abc%` = bắt đầu bằng `abc`; `%abc%` = chứa `abc`.',
    source: {
      name: 'Google Android Developers — Introduction to SQL',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-6-pathway-1/android-basics-compose-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        "The SQL statement SELECT * FROM contacts WHERE name LIKE '%Milton' returns all rows where the value of the name column begins with Milton.",
    },
  },
  {
    id: 'SRC-DATA-18',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Cache', 'Cache Invalidation'],
    question:
      'Một ứng dụng đa ngôn ngữ dùng cùng một URL /api/v1/home và phân biệt ngôn ngữ qua header Accept-Language. Khi bật HTTP Disk Cache, người dùng chuyển từ tiếng Việt sang tiếng Anh nhưng vẫn nhận lại dữ liệu tiếng Việt từ cache. Nguyên nhân và giải pháp theo đặc tả MDN HTTP Caching là gì?',
    options: [
      'Do bộ nhớ đệm không thể lưu phản hồi có mã hóa UTF-8 khi dùng GET; cần chuyển sang phương thức POST kèm body ngôn ngữ',
      'Do phản hồi thiếu header Expires kiểu cũ nên client không tự xóa được bản ghi; cần thay bằng Pragma: no-cache',
      'Do phản hồi thiếu header Vary: Accept-Language khiến cache khóa thuần theo URL; cần thêm Vary để tách khóa theo ngôn ngữ',
      'Do phản hồi mã HTTP 200 không bao giờ được làm mới tự động; cần đổi API sang trả mã HTTP 201 cho mọi lệnh GET',
    ],
    correctIndex: 2,
    hint: 'Khi một URL trả về nhiều biến thể nội dung dựa trên request header, HTTP Cache cần biết header nào tham gia tạo khóa phân biệt bản ghi.',
    explanation:
      'Mặc định HTTP Cache dùng URL làm khóa lưu trữ chính. Khi cùng một URL trả về nội dung khác nhau dựa trên request header (như Accept-Language hoặc Accept-Encoding), máy chủ bắt buộc phải gửi kèm header Vary (ví dụ Vary: Accept-Language) để cache biết phải ghép thêm giá trị header đó vào khóa phân biệt bản ghi, tránh trả nhầm dữ liệu cũ của ngôn ngữ khác.',
    theory:
      'Theo MDN HTTP Caching, header Vary chỉ định các request header bổ sung ảnh hưởng đến nội dung phản hồi để hệ thống cache lập khóa phụ chính xác và tránh trả nhầm bản sao sai ngữ cảnh.',
    examTip:
      'Cùng một URL nhưng nội dung phụ thuộc request header (ngôn ngữ, định dạng nén) -> luôn kiểm tra header `Vary` để tránh lỗi trả nhầm cache.',
    source: {
      name: 'MDN Web Docs — HTTP Caching',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-DATA-19',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Offline Data', 'CRUD', 'Database', 'Room'],
    question:
      'Trong ứng dụng Offline-First, nếu người dùng xóa một bản ghi ghi chú khi đang mất mạng và ứng dụng xóa cứng (hard delete) ngay hàng đó khỏi Room, rủi ro đồng bộ nào sẽ xảy ra ở lần kéo dữ liệu tiếp theo và hướng dẫn Android Offline-First xử lý ra sao?',
    options: [
      'SQLite tự động đẩy lệnh xóa vào hàng đợi ngoại tuyến ẩn và phát lại lên máy chủ ngay khi thiết bị có mạng trở lại',
      'Trình biên dịch Room sẽ báo lỗi vì cơ chế bảo vệ dữ liệu cấm thực hiện lệnh @Delete khi thiết bị không có mạng',
      'Máy chủ tự suy ra bản ghi bị xóa dựa trên số lượng hàng ít hơn từ client và lập tức xóa bản ghi đó trên toàn hệ thống',
      'Bản ghi sẽ "sống lại" ở lần sync kế tiếp; cần đánh dấu xóa mềm (soft delete) cục bộ và chỉ xóa hẳn sau khi server xác nhận',
    ],
    correctIndex: 3,
    hint: 'Nếu xóa mất hẳn hàng đó trong DB cục bộ khi offline, đến lúc kéo dữ liệu từ server về, ứng dụng có còn biết người dùng từng xóa nó không?',
    explanation:
      'Khi xóa cứng cục bộ trong lúc offline, ứng dụng mất dấu vết rằng bản ghi từng bị người dùng xóa; lúc có mạng và đồng bộ kéo từ server về, bản ghi đó lại được chèn trở lại DB (hiện tượng resurrection). Kiến trúc Offline-First khắc phục bằng soft delete (đánh dấu cờ isDeleted / trạng thái chờ xóa), lọc bỏ khỏi truy vấn hiển thị UI, đẩy yêu cầu DELETE qua WorkManager rồi mới dọn sạch hàng cục bộ khi server xác nhận.',
    theory:
      'Trong đồng bộ Offline-First, thao tác xóa ngoại tuyến cần dùng mô hình soft delete (tombstone) kết hợp hàng đợi đồng bộ để ngăn bản ghi bị tái tạo lại từ máy chủ trước khi lệnh xóa được xác nhận.',
    examTip:
      'Xóa dữ liệu khi offline: đừng hard delete ngay kẻo bản ghi "sống lại" khi sync -> dùng soft delete (`isDeleted = true`) chờ server xác nhận.',
    source: {
      name: 'Google Android Developers — Build an offline-first app',
      url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DATA-20',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Offline Data', 'Cache Invalidation', 'Static Data', 'Local Storage', 'Preferences', 'Key-Value'],
    question:
      'Theo mẫu đồng bộ kiến trúc Offline-First của Android Developers (Now in Android), để đồng bộ dữ liệu danh mục và bài viết lớn mà không phải tải lại toàn bộ tập dữ liệu mỗi lần vô hiệu hóa cache, cơ chế Change List phối hợp Local Storage nào được áp dụng?',
    options: [
      'Lưu toàn bộ danh sách bài viết thành chuỗi JSON lớn trong Preferences DataStore và ghi đè lại từ đầu mỗi 5 phút',
      'Lưu mốc changeListVersion trong DataStore, chỉ tải danh sách ID thay đổi để cập nhật Room rồi mới nâng mốc phiên bản',
      'Xóa sạch tệp cơ sở dữ liệu SQLite cục bộ mỗi lần mở ứng dụng rồi tải lại toàn bộ dữ liệu tĩnh và động từ trang đầu',
      'Tải toàn bộ dữ liệu mới từ server rồi so sánh từng ký tự JSON trên Main Thread với bộ nhớ đệm RAM để tìm sai khác',
    ],
    correctIndex: 1,
    hint: 'Để tránh tải lại toàn bộ tập dữ liệu lớn, hãy kết hợp kho Key-Value nhẹ lưu mốc phiên bản với bảng Room chỉ cập nhật phần chênh lệch.',
    explanation:
      'Kỹ thuật đồng bộ gia tăng bằng Change List lưu một con trỏ phiên bản gọn nhẹ (changeListVersion) trong Preferences/DataStore. Khi đồng bộ, client gửi mốc phiên bản hiện có để server chỉ trả về danh sách các ID vừa thêm/sửa/xóa kể từ mốc đó; client tải đúng phần thay đổi, áp dụng cập nhật/xóa vào Room trong transaction và chỉ cập nhật mốc phiên bản mới sau khi ghi DB thành công.',
    theory:
      'Đồng bộ gia tăng (Incremental Sync) dùng Change List kết hợp lưu mốc phiên bản trong Key-Value DataStore và dữ liệu chính trong Room giúp giảm mạnh băng thông và vô hiệu hóa cache chính xác tới từng bản ghi.',
    examTip:
      'Nhớ mẫu Incremental Sync của Android Offline-First: lưu `changeListVersion` ở DataStore -> chỉ tải delta IDs thay đổi -> cập nhật Room -> nâng version sau cùng.',
    source: {
      name: 'Google Android Developers — Build an offline-first app',
      url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      license: 'CC BY 4.0',
    },
  },
];
