import type { RawQuestion } from '../../types/quiz';

export const MAD_DATA_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-DATA-01',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Local Storage', 'Preferences', 'Key-Value'],
    question:
      'Một ứng dụng di động cần lưu các thiết lập nhỏ gọn của người dùng như chế độ giao diện tối (Dark Mode), ngôn ngữ hiển thị và cờ đã xem màn hình hướng dẫn. Giải pháp Local Storage nào phù hợp nhất?',
    options: [
      'Cơ sở dữ liệu quan hệ SQLite hoặc Room kèm bảng cấu hình chuẩn hóa để đảm bảo giao dịch ACID cho từng tùy chọn',
      'Lưu trữ dạng Key-Value như SharedPreferences, Jetpack DataStore (Android) hoặc UserDefaults (iOS)',
      'Lưu tệp JSON cấu hình trong thư mục bộ nhớ trong filesDir rồi đọc và phân tích lại toàn bộ mỗi khi mở màn hình',
      'Giữ đối tượng cấu hình trong bộ nhớ đệm LruCache của lớp Application để truy xuất tức thì không cần đọc từ đĩa',
    ],
    correctIndex: 1,
    hint: 'Dữ liệu cấu hình chỉ gồm vài cặp khóa-giá trị nhỏ nhưng cần bền vững qua các lần tắt mở app; cơ chế lưu trữ nào sinh ra cho đúng nhu cầu này?',
    explanation:
      'SharedPreferences, Jetpack DataStore và UserDefaults được thiết kế chuyên biệt cho dữ liệu cấu hình nhỏ dạng cặp khóa-giá trị (Key-Value) cần tồn tại qua các lần khởi động lại. SQLite/Room quá cồng kềnh cho vài cờ đơn giản, tự quản lý tệp JSON trong filesDir dễ phát sinh lỗi đồng bộ ghi, còn LruCache trên RAM sẽ mất sạch khi tiến trình ứng dụng bị đóng.',
    theory:
      'Cơ chế lưu trữ Key-Value (Preferences/DataStore/UserDefaults) là lựa chọn chuẩn cho các thiết lập gọn nhẹ, không có quan hệ phức tạp và cần bền vững giữa các phiên chạy.',
    examTip:
      'Thấy từ khóa "Dark Mode, ngôn ngữ, cờ onboarding, cài đặt nhỏ" -> chọn ngay Preferences / DataStore / Key-Value.',
  },
  {
    id: 'MAD-DATA-02',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Local Storage', 'Database', 'SQLite'],
    question:
      'Ứng dụng thương mại điện tử cần lưu trữ hàng nghìn sản phẩm, danh mục và giỏ hàng có quan hệ chặt chẽ, hỗ trợ lọc theo khoảng giá, tìm kiếm và sắp xếp linh hoạt ngay cả khi không có mạng. Phương án lưu trữ cục bộ nào tối ưu nhất?',
    options: [
      'Lưu toàn bộ danh sách sản phẩm thành chuỗi JSON nén trong Preferences DataStore rồi lọc bằng Kotlin Collection trên RAM',
      'Tách dữ liệu thành nhiều tệp JSON theo từng danh mục trong filesDir để đọc từng phần khi người dùng mở bộ lọc giá',
      'Duy trì toàn bộ sản phẩm trong một Singleton Repository kết hợp LruCache trên RAM để tìm kiếm và sắp xếp tức thì',
      'Cơ sở dữ liệu quan hệ cục bộ SQLite hoặc thư viện trừu tượng hóa Room có hỗ trợ chỉ mục',
    ],
    correctIndex: 3,
    hint: 'Khi cần lọc theo điều kiện, nối bảng nhiều thực thể và sắp xếp hàng nghìn bản ghi bền vững trên máy, giải pháp nào tránh phải nạp toàn bộ vào RAM?',
    explanation:
      'SQLite/Room hỗ trợ mô hình bảng quan hệ, khóa ngoại, lập chỉ mục và truy vấn lọc/sắp xếp hiệu quả trực tiếp trên đĩa với tập dữ liệu lớn. Lưu JSON lớn trong Preferences DataStore hoặc nhiều tệp filesDir buộc ứng dụng phải nạp và parse lại khi lọc đa điều kiện, còn Singleton/LruCache trên RAM không bền vững khi tiến trình bị tắt.',
    theory:
      'Dữ liệu có cấu trúc phức tạp, số lượng bản ghi lớn và cần truy vấn điều kiện, sắp xếp hoặc nối bảng phải được lưu trong cơ sở dữ liệu cục bộ như SQLite/Room.',
    examTip:
      'Gặp yêu cầu "hàng nghìn bản ghi, quan hệ nhiều bảng, lọc/tìm kiếm/sắp xếp" -> chọn SQLite/Room Database.',
  },
  {
    id: 'MAD-DATA-03',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['SQLite', 'Database'],
    question:
      'Đặc điểm kiến trúc cốt lõi nào giúp SQLite trở thành cơ sở dữ liệu quan hệ phổ biến nhất trên cả Android và iOS?',
    options: [
      'Là CSDL quan hệ nhúng (embedded), không cần tiến trình máy chủ riêng, lưu trong tệp cục bộ và hỗ trợ đầy đủ ACID',
      'Chạy như một dịch vụ nền độc lập trên thiết bị, cho phép nhiều ứng dụng chia sẻ kết nối qua socket cục bộ',
      'Lưu trữ theo mô hình tài liệu NoSQL không cần lược đồ bảng cố định để dễ thay đổi cấu trúc trường dữ liệu',
      'Giữ toàn bộ bảng dữ liệu trên bộ nhớ RAM khi app chạy và chỉ ghi xuống đĩa lúc hệ điều hành sắp tắt tiến trình',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu cách triển khai SQLite với hệ quản trị kiểu MySQL/PostgreSQL: nó có cần chạy tiến trình server riêng hay nhúng trực tiếp vào ứng dụng?',
    explanation:
      'SQLite là thư viện C nhúng trực tiếp vào tiến trình ứng dụng (embedded, serverless, zero-configuration), lưu toàn bộ cơ sở dữ liệu trong một tệp đơn trên đĩa và tuân thủ đầy đủ tính chất ACID. SQLite không chạy tiến trình dịch vụ socket riêng, không phải CSDL tài liệu NoSQL và ghi giao dịch trực tiếp xuống đĩa chứ không chỉ giữ trên RAM.',
    theory:
      'SQLite là hệ quản trị CSDL quan hệ nhúng (embedded RDBMS), gọn nhẹ, không cần máy chủ riêng (serverless) và đảm bảo toàn vẹn giao dịch theo chuẩn ACID.',
    examTip:
      'Nhớ bộ tứ đặc trưng của SQLite: Embedded + Serverless + Single-file + ACID.',
  },
  {
    id: 'MAD-DATA-04',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Room', 'Database', 'CRUD'],
    question:
      'Trong thư viện Room Persistence Library của Android Jetpack, ba thành phần kiến trúc cốt lõi nào phối hợp với nhau để quản lý cơ sở dữ liệu và thực hiện các thao tác CRUD?',
    options: [
      'ContentProvider, SQLiteOpenHelper và CursorLoader để quản lý truy vấn dữ liệu và thông báo thay đổi bảng',
      '@Table khai báo lược đồ cột, @Repository xử lý CRUD bất đồng bộ và @Schema quản lý phiên bản nâng cấp CSDL',
      '@Entity đại diện bảng dữ liệu, @Dao định nghĩa phương thức CRUD và @Database giữ cấu hình cùng phiên bản',
      'RoomBuilder khởi tạo tệp SQLite, ContentValues đóng gói dữ liệu ghi mới và TypeConverter ánh xạ kết quả',
    ],
    correctIndex: 2,
    hint: 'Room phân tách rõ ba vai trò: mô tả lược đồ bảng, định nghĩa giao diện truy vấn và làm cổng kết nối CSDL — bộ ba annotation chuẩn của nó là gì?',
    explanation:
      'Kiến trúc Room xoay quanh 3 trụ cột chính: @Entity mô tả lược đồ bảng trong SQLite, @Dao (Data Access Object) định nghĩa các phương thức truy vấn/thêm/sửa/xóa, và lớp trừu tượng kế thừa RoomDatabase gắn @Database làm điểm truy cập chính. SQLiteOpenHelper/CursorLoader hay ContentValues thuộc API cấp thấp cũ, còn @Table/@Repository/@Schema không phải bộ annotation của Room.',
    theory:
      'Room gồm 3 trụ cột: Entity (lược đồ bảng), DAO (giao diện thao tác CRUD) và Database (lớp chứa kết nối, danh sách Entity và phiên bản schema).',
    examTip:
      'Thuộc lòng bộ ba Room: @Entity (bảng) + @Dao (truy vấn CRUD) + @Database (cổng kết nối).',
  },
  {
    id: 'MAD-DATA-05',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['CRUD', 'Room', 'Database'],
    question:
      'Xét đoạn mã DAO của Room dưới đây. Khi gọi hàm saveNote() với một đối tượng NoteEntity có giá trị khóa chính (id) đã tồn tại trong bảng notes, điều gì sẽ xảy ra?',
    codeSnippet: `@Dao
interface NoteDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun saveNote(note: NoteEntity)

    @Query("SELECT * FROM notes ORDER BY updatedAt DESC")
    suspend fun getAllNotes(): List<NoteEntity>
}`,
    options: [
      'Bản ghi cũ trùng khóa chính bị xóa và thay thế bởi dữ liệu bản ghi mới',
      'Room ném ngoại lệ SQLiteConstraintException và hủy bỏ giao dịch giống hành vi mặc định khi trùng khóa',
      'Room giữ nguyên bản ghi cũ trong bảng notes và lặng lẽ bỏ qua bản ghi mới mà không ném ngoại lệ',
      'Room chỉ cập nhật những cột thay đổi tại chỗ mà không xóa hàng cũ hay kích hoạt ràng buộc ON DELETE CASCADE',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt các giá trị của OnConflictStrategy (REPLACE, IGNORE, ABORT) và cách SQLite thực hiện REPLACE so với lệnh UPDATE tại chỗ.',
    explanation:
      'Thuộc tính onConflict = OnConflictStrategy.REPLACE chỉ định SQLite xóa hàng cũ trùng khóa chính rồi chèn hàng mới thay thế (vì xóa-và-chèn-lại nên có thể kích hoạt ON DELETE CASCADE, khác với @Update/@Upsert cập nhật tại chỗ). Ném ngoại lệ là hành vi mặc định của ABORT, còn bỏ qua lặng lẽ bản ghi mới là hành vi của IGNORE.',
    theory:
      'Trong Room, OnConflictStrategy quy định cách xử lý xung đột khi @Insert: ABORT (mặc định, hủy và báo lỗi), IGNORE (bỏ qua bản ghi mới) và REPLACE (ghi đè bản ghi cũ).',
    examTip:
      'Đọc kỹ tham số onConflict: REPLACE = ghi đè, IGNORE = bỏ qua, ABORT = ném lỗi và rollback.',
  },
  {
    id: 'MAD-DATA-06',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Preferences', 'Key-Value', 'Local Storage'],
    question:
      'Khi ghi dữ liệu bằng SharedPreferences.Editor trên Android, sự khác biệt chính giữa phương thức apply() và commit() là gì?',
    options: [
      'apply() chỉ cập nhật bản sao trên RAM trong phiên hiện tại, còn commit() mới ghi bền vững xuống tệp XML',
      'apply() ghi đồng bộ trực tiếp trên luồng gọi và trả về Boolean, còn commit() đẩy vào hàng đợi ghi nền',
      'apply() tự động gom các thao tác vào một giao dịch SQLite, còn commit() ghi từng khóa rời rạc xuống đĩa',
      'apply() cập nhật RAM ngay rồi ghi đĩa bất đồng bộ (không trả kết quả), còn commit() ghi đồng bộ và trả về Boolean',
    ],
    correctIndex: 3,
    hint: 'Cả hai phương thức đều lưu xuống tệp XML bền vững; sự khác nhau cốt lõi nằm ở tính đồng bộ/bất đồng bộ khi ghi đĩa và kiểu giá trị trả về.',
    explanation:
      'apply() cập nhật bản sao SharedPreferences trong bộ nhớ ngay lập tức rồi đẩy thao tác ghi tệp XML xuống đĩa bất đồng bộ nên không chặn UI Thread (trả về void). Ngược lại, commit() ghi đĩa đồng bộ trực tiếp trên luồng gọi và trả về true/false xác nhận kết quả; cả hai đều ghi tệp XML bền vững chứ không chỉ giữ trên RAM hay dùng giao dịch SQLite.',
    theory:
      'Ưu tiên apply() thay cho commit() khi gọi trên Main Thread để tránh chặn luồng giao diện; chỉ dùng commit() trên luồng nền khi thực sự cần biết kết quả ghi thành công hay thất bại.',
    examTip:
      'Mẹo nhớ nhanh: apply = Async (không chặn, void); commit = đồng bộ (chặn, trả về Boolean).',
  },
  {
    id: 'MAD-DATA-07',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Static Data', 'Local Storage'],
    question:
      'Ứng dụng cần hiển thị danh sách mã vùng điện thoại quốc tế và danh mục tỉnh/thành phố vốn rất ít thay đổi. Cách tối ưu Static Data nào giúp giảm độ trễ mở màn hình và tiết kiệm băng thông mạng nhất?',
    options: [
      'Gọi REST API tải danh sách khi mở hộp thoại chọn địa chỉ rồi giữ tạm trong LruCache trên bộ nhớ RAM',
      'Đóng gói sẵn tệp dữ liệu tĩnh trong thư mục assets/ hoặc res/raw/ của ứng dụng để đọc trực tiếp cục bộ',
      'Tạo bảng SQLite rỗng khi cài đặt rồi dùng WorkManager tải lại toàn bộ danh mục từ server định kỳ mỗi ngày',
      'Tải danh sách qua mạng ở lần mở đầu tiên rồi lưu toàn bộ thành một chuỗi JSON duy nhất trong SharedPreferences',
    ],
    correctIndex: 1,
    hint: 'Với dữ liệu tham chiếu hầu như không biến động theo thời gian, làm sao để truy xuất tức thì ngay cả trong lần mở ứng dụng đầu tiên khi không có mạng?',
    explanation:
      'Dữ liệu tĩnh (Static Data) hiếm biến động nên được đóng gói sẵn trong gói ứng dụng (assets/, res/raw/ trên Android hoặc resource bundle trên iOS) để đọc cục bộ tức thì không phụ thuộc kết nối mạng. Gọi API kèm LruCache hay tải định kỳ bằng WorkManager gây tốn băng thông và vẫn bị trễ ở lần đầu, còn lưu JSON lớn trong SharedPreferences không đúng mục đích lưu cấu hình nhỏ.',
    theory:
      'Đóng gói Static Data vào gói cài đặt (assets/raw hoặc pre-populated DB) giúp giảm lời gọi mạng dư thừa, tăng tốc độ phản hồi UI và đảm bảo sẵn sàng ở chế độ offline.',
    examTip:
      'Dữ liệu tham chiếu ít thay đổi (tỉnh thành, mã quốc gia, đơn vị đo) -> đóng gói cục bộ trong assets/raw.',
  },
  {
    id: 'MAD-DATA-08',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Cache', 'Local Storage'],
    question:
      'Vai trò chính của việc áp dụng lớp Cache cục bộ cho dữ liệu tải từ máy chủ trong ứng dụng di động là gì?',
    options: [
      'Đảm bảo dữ liệu cục bộ luôn đồng bộ tức thời theo thời gian thực với backend mà không cần kiểm tra hạn dùng',
      'Giảm độ trễ hiển thị, tiết kiệm băng thông di động và giảm tải yêu cầu lặp lên máy chủ',
      'Loại bỏ hoàn toàn nhu cầu thiết kế trạng thái đang tải và xử lý lỗi kết nối ở tầng giao diện người dùng',
      'Lưu trữ bền vững vĩnh viễn dữ liệu người dùng tạo ra để thay thế hoàn toàn cơ sở dữ liệu cục bộ chính',
    ],
    correctIndex: 1,
    hint: 'Khi lưu tạm bản sao kết quả API gần người dùng hơn, ba lợi ích trực tiếp về tốc độ phản hồi, lưu lượng mạng và áp lực máy chủ là gì?',
    explanation:
      'Caching lưu tạm kết quả truy xuất tốn kém (như phản hồi API hoặc ảnh đã tải) gần người dùng hơn, nhờ đó giảm độ trễ hiển thị, tiết kiệm 4G/5G và giảm số yêu cầu lặp lại lên backend. Cache không tự đảm bảo tính thời gian thực (vẫn cần Cache Invalidation), không loại bỏ trạng thái Loading/Error khi cache miss và không thay thế lưu trữ bền vững cho dữ liệu gốc của người dùng.',
    theory:
      'Caching đánh đổi một phần dung lượng lưu trữ cục bộ và độ tươi tức thì để đổi lấy tốc độ phản hồi nhanh, giảm tiêu thụ mạng và tăng tính sẵn sàng của ứng dụng.',
    examTip:
      'Lợi ích kinh điển của Cache: Nhanh hơn (giảm latency) + Tiết kiệm mạng + Giảm tải server.',
  },
  {
    id: 'MAD-DATA-09',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Cache Invalidation', 'Cache'],
    question:
      'Trong chiến lược Cache Invalidation, cơ chế TTL (Time-To-Live) hoạt động như thế nào?',
    options: [
      'Theo dõi tần suất truy cập của từng khóa cache và tự động loại bỏ mục ít dùng nhất khi dung lượng đệm đạt ngưỡng tối đa',
      'Gửi yêu cầu kiểm tra mã hash nội dung lên máy chủ mỗi lần đọc cache để xác minh dữ liệu có thay đổi không',
      'Gắn thời hạn hiệu lực cho bản ghi cache; khi quá mốc này, dữ liệu bị coi là hết hạn và cần làm mới từ nguồn',
      'Tự động xóa toàn bộ dữ liệu đệm trên đĩa mỗi khi ứng dụng chuyển xuống nền hoặc thiết bị đổi mạng kết nối',
    ],
    correctIndex: 2,
    hint: 'Cụm "Time-To-Live" gắn trực tiếp với khoảng thời gian sống của bản ghi đệm — đừng nhầm nó với thuật toán đẩy bộ nhớ LRU hay xác thực theo ETag.',
    explanation:
      'TTL (Time-To-Live) quy định khoảng thời gian sống tối đa của bản ghi cache (ví dụ 5 phút hoặc 1 giờ). Khi kiểm tra thấy `now - cachedAt > ttl`, ứng dụng xem dữ liệu đã hết hạn (stale) và tải mới từ nguồn gốc. Loại bỏ mục ít dùng nhất là chính sách thay thế bộ nhớ LRU, còn so sánh mã hash với server là cơ chế Conditional GET/ETag.',
    theory:
      'TTL (Time-To-Live) là kỹ thuật Cache Invalidation đơn giản và phổ biến nhất, dựa trên khoảng thời gian sống quy định trước để quyết định thời điểm làm mới dữ liệu.',
    examTip:
      'TTL = Time-To-Live = "hạn sử dụng" của cache; quá hạn thì coi như stale và phải revalidate/fetch lại.',
  },
  {
    id: 'MAD-DATA-10',
    topicId: 'MAD-DATA',
    difficulty: 'easy',
    keywords: ['Offline Data', 'Local Storage', 'Database'],
    question:
      'Mục tiêu cốt lõi của việc hỗ trợ Offline Data trong thiết kế ứng dụng di động hiện đại là gì?',
    options: [
      'Chuyển toàn bộ nghiệp vụ nhạy cảm như xác thực mật khẩu và thanh toán sang xử lý hoàn toàn cục bộ trên thiết bị',
      'Cho phép xem lại dữ liệu đệm cũ nhưng bắt buộc khóa toàn bộ thao tác tạo hoặc sửa dữ liệu cho đến khi có mạng',
      'Chủ động ngắt kết nối máy chủ sau lần tải đầu tiên để tiết kiệm tối đa cước di động và pin trong cả phiên dùng',
      'Duy trì khả năng xem dữ liệu đã lưu và thực hiện thao tác cốt lõi khi mất mạng, sau đó đồng bộ khi có mạng lại',
    ],
    correctIndex: 3,
    hint: 'Kết nối di động hay chập chờn; Offline Data không nhằm loại bỏ máy chủ mà hướng đến trải nghiệm liền mạch cả lúc mất sóng lẫn lúc kết nối lại.',
    explanation:
      'Kết nối di động thường xuyên không ổn định (thang máy, tầng hầm, vùng sóng yếu). Hỗ trợ Offline Data giúp trải nghiệm không bị đứt gãy: người dùng vẫn đọc được dữ liệu đã lưu cục bộ và thực hiện các thao tác cốt lõi chờ đồng bộ khi có mạng lại. Nghiệp vụ thanh toán vẫn cần xác nhận từ máy chủ, và ứng dụng cũng không tự khóa thao tác ghi hoặc ngắt mạng chủ động.',
    theory:
      'Hỗ trợ Offline Data nâng cao độ tin cậy và trải nghiệm người dùng di động bằng cách duy trì khả năng đọc/thao tác trên dữ liệu cục bộ khi mất mạng và đồng bộ hóa về sau.',
    examTip:
      'Offline Data != ứng dụng không bao giờ dùng mạng; nó nghĩa là "vẫn dùng được khi mất mạng và đồng bộ lại khi online".',
  },
  {
    id: 'MAD-DATA-11',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Room', 'SQLite', 'Database'],
    question:
      'So với việc sử dụng trực tiếp SQLiteOpenHelper và Cursor thuần trên Android, ưu điểm kỹ thuật quan trọng nhất của Room Persistence Library là gì?',
    options: [
      'Kiểm tra cú pháp SQL và ánh xạ bảng/cột ngay lúc biên dịch (compile-time), giảm mã lặp và hỗ trợ truy vấn phản ứng',
      'Thay thế hoàn toàn lõi SQLite bằng CSDL hướng đối tượng giúp lưu thẳng lớp Kotlin không cần lược đồ bảng',
      'Tự động tối ưu hóa câu lệnh để mọi truy vấn đọc/ghi đều chạy an toàn trực tiếp trên Main Thread không bị lỗi',
      'Tự động sinh lớp Migration nâng cấp lược đồ cho mọi thay đổi phức tạp như tách bảng mà không cần cấu hình thêm',
    ],
    correctIndex: 0,
    hint: 'Lỗi sai tên cột hay cú pháp SQL khi viết bằng chuỗi thuần thường chỉ lộ ra lúc nào, và Room giải quyết điểm yếu đó ở giai đoạn nào?',
    explanation:
      'Room là lớp trừu tượng phía trên SQLite (không thay thế lõi SQLite bằng NoSQL), nổi bật nhờ kiểm chứng câu lệnh @Query và ánh xạ cột ngay tại thời điểm biên dịch (compile-time) qua annotation processor/KSP, đồng thời giảm mã lặp Cursor và hỗ trợ Flow/LiveData. Room mặc định cấm truy vấn trên Main Thread và các migration phức tạp vẫn cần định nghĩa hoặc kiểm thử kỹ.',
    theory:
      'Room không thay thế SQLite mà bọc trên SQLite để mang lại compile-time SQL verification, ánh xạ Entity tự động và tích hợp mượt với Coroutines/Flow/LiveData.',
    examTip:
      'Ưu điểm số 1 của Room trong đề thi luôn là: kiểm tra câu lệnh SQL ngay lúc biên dịch (compile-time verification).',
  },
  {
    id: 'MAD-DATA-12',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'CRUD', 'Database'],
    question:
      'Đoạn mã SQLite dưới đây tiềm ẩn lỗ hổng bảo mật nghiêm trọng nào và cách khắc phục chuẩn nhất là gì?',
    codeSnippet: `// Hàm tìm sinh viên theo từ khóa người dùng nhập
fun findStudent(db: SQLiteDatabase, keyword: String): Cursor {
    val sql = "SELECT * FROM students WHERE name = '" + keyword + "'"
    return db.rawQuery(sql, null)
}`,
    options: [
      'Rò rỉ kết nối vì chưa đóng SQLiteDatabase; khắc phục bằng cách gọi db.close() ngay trước khi trả về đối tượng Cursor',
      'Tranh chấp khóa giao dịch khi nhiều luồng gọi song song; khắc phục bằng cách bọc rawQuery trong khối beginTransaction()',
      'Lỗ hổng SQL Injection do nối chuỗi đầu vào; khắc phục bằng truy vấn tham số hóa `?` và selectionArgs',
      'Mất bộ đệm câu lệnh biên dịch vì chuỗi SQL thay đổi liên tục; khắc phục bằng cách đổi dấu `=` thành toán tử `IN`',
    ],
    correctIndex: 2,
    hint: 'Hãy thử thay giá trị `keyword` bằng một chuỗi chứa dấu nháy đơn kèm điều kiện SQL luôn đúng; kỹ thuật ràng buộc tham số nào ngăn chặn việc này?',
    explanation:
      'Ghép trực tiếp biến keyword do người dùng nhập vào chuỗi SQL tạo lỗ hổng SQL Injection (ví dụ nhập `\' OR \'1\'=\'1`). Cách khắc phục chuẩn là dùng truy vấn tham số hóa (`WHERE name = ?` kèm `arrayOf(keyword)`) hoặc `:keyword` trong Room để bind giá trị an toàn. Gọi `db.close()` trước khi trả Cursor sẽ làm hỏng Cursor đang mở, còn `beginTransaction()` hay toán tử `IN` không xử lý lỗ hổng chèn mã SQL.',
    theory:
      'Luôn sử dụng parameterized query (binding arguments `?` trong SQLite hoặc `:param` trong Room) và tuyệt đối không nối chuỗi đầu vào người dùng trực tiếp vào câu lệnh SQL.',
    examTip:
      'Thấy dấu `+ userInput` nằm trong chuỗi `SELECT/DELETE/UPDATE` -> nghĩ ngay đến SQL Injection và cách sửa bằng tham số hóa (`?` / `:param`).',
  },
  {
    id: 'MAD-DATA-13',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Room', 'Database'],
    question:
      'Trong Room, khi một @Entity có thuộc tính kiểu Date hoặc List<String> mà SQLite không hỗ trợ lưu trực tiếp, lập trình viên cần sử dụng cơ chế nào dưới đây?',
    codeSnippet: `class Converters {
    @TypeConverter
    fun fromTimestamp(value: Long?): Date? = value?.let { Date(it) }

    @TypeConverter
    fun dateToTimestamp(date: Date?): Long? = date?.time
}`,
    options: [
      'Gắn @Ignore lên thuộc tính phức tạp để Room tự tuần tự hóa sang tệp phụ trong bộ nhớ nội bộ của ứng dụng',
      'Đánh dấu thuộc tính bằng @Embedded để Room tự trải phẳng mọi kiểu Date hoặc List thành nhiều cột nguyên thủy',
      'Khai báo @Relation trên thuộc tính đó để Room tự sinh bảng trung gian lưu giá trị ngày tháng hoặc danh sách',
      'Định nghĩa hàm @TypeConverter chuyển đổi hai chiều sang kiểu SQLite hỗ trợ và đăng ký qua @TypeConverters',
    ],
    correctIndex: 3,
    hint: 'SQLite chỉ hỗ trợ các kiểu nguyên thủy như INTEGER, REAL, TEXT, BLOB; cơ chế nào trong Room chuyển đổi qua lại giữa kiểu Kotlin tùy chỉnh và kiểu SQLite?',
    explanation:
      'SQLite chỉ lưu các kiểu cơ bản (NULL, INTEGER, REAL, TEXT, BLOB), nên Room dùng các hàm đánh dấu @TypeConverter (đăng ký qua @TypeConverters trên Database/DAO/Entity) để chuyển đổi hai chiều giữa kiểu tùy chỉnh (như Date <-> Long timestamp) và kiểu SQLite. @Ignore sẽ bỏ qua hoàn toàn thuộc tính không lưu vào bảng, @Embedded chỉ trải phẳng các trường của một lớp đối tượng lồng nhau, còn @Relation dùng để truy vấn quan hệ giữa các bảng.',
    theory:
      '@TypeConverter cho phép Room ánh xạ hai chiều giữa các kiểu dữ liệu tùy chỉnh (Date, Instant, Enum, List) và các kiểu nguyên thủy mà SQLite hỗ trợ.',
    examTip:
      'Lưu `Date`/`Instant`/`BigDecimal` trong Room -> luôn cần `@TypeConverter` + khai báo `@TypeConverters` trên lớp `@Database`.',
  },
  {
    id: 'MAD-DATA-14',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Room', 'Database', 'Offline Data'],
    question:
      'Xét phương thức truy vấn trong Room DAO trả về kiểu Flow dưới đây. Nhận định nào mô tả chính xác cơ chế hoạt động của nó?',
    codeSnippet: `@Dao
interface ProductDao {
    @Query("SELECT * FROM products WHERE inStock = 1")
    fun observeInStockProducts(): Flow<List<ProductEntity>>
}`,
    options: [
      'Phương thức bắt buộc phải gắn thêm từ khóa suspend ở đầu để Room chuyển sang luồng nền và biên dịch hợp lệ',
      'Room tự chạy truy vấn trên luồng nền và phát danh sách mới mỗi khi dữ liệu bảng products có sự thay đổi',
      'Flow chỉ thực thi truy vấn và phát kết quả đúng một lần lúc đăng ký thu thập, không phản ứng khi bảng đổi',
      'Room tự động thăm dò bảng products định kỳ mỗi giây một lần trên luồng nền để đẩy lại dữ liệu mới về UI',
    ],
    correctIndex: 1,
    hint: 'So sánh truy vấn một lần (`suspend fun`) với truy vấn phản ứng (`Flow<T>`) trong Room: liệu hàm trả về Flow có cần `suspend` và nó cập nhật theo cơ chế nào?',
    explanation:
      'Khi hàm @Query của Room trả về Flow<T>, Room sử dụng InvalidationTracker để theo dõi bảng products: truy vấn chạy bất đồng bộ trên luồng nền và tự động chạy lại rồi emit danh sách mới mỗi khi bảng bị thay đổi (không phải thăm dò định kỳ mỗi giây). Vì bản thân Flow đã được thu thập bất đồng bộ trong coroutine, hàm DAO trả về Flow không cần gắn từ khóa suspend.',
    theory:
      'Truy vấn Room trả về Flow<T> tự động quan sát thay đổi bảng cục bộ, phát dữ liệu mới liên tục về UI Layer và thực thi an toàn ngoài Main Thread mà không cần gắn suspend.',
    examTip:
      'Trong Room DAO: truy vấn một lần (one-shot) dùng `suspend fun`, truy vấn quan sát liên tục dùng `fun ...: Flow<T>` (không cần `suspend`).',
  },
  {
    id: 'MAD-DATA-15',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Preferences', 'Key-Value', 'Local Storage'],
    question:
      'Vì sao Android Jetpack khuyến nghị di chuyển từ SharedPreferences sang Jetpack DataStore (Preferences DataStore / Proto DataStore) cho lưu trữ Key-Value hiện đại?',
    options: [
      'Hoạt động hoàn toàn bất đồng bộ với Coroutines/Flow, cập nhật nguyên tử, xử lý lỗi I/O rõ ràng và không chặn Main Thread',
      'Hỗ trợ ngôn ngữ truy vấn SQL đầy đủ cùng khóa ngoại và lập chỉ mục để thay thế Room cho tập dữ liệu lớn',
      'Cung cấp API đọc đồng bộ tức thì ngay trên Main Thread nhờ bộ đệm tĩnh để không phải dùng Coroutines hay Flow',
      'Tự động đồng bộ hóa dữ liệu cấu hình lên đám mây theo thời gian thực mà không cần thiết kế tầng kết nối mạng',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu các điểm yếu lịch sử của SharedPreferences (nguy cơ ANR, lỗi parse tệp khó bắt, thiếu tính nguyên tử) với thiết kế của DataStore.',
    explanation:
      'SharedPreferences có API đồng bộ dễ gây chặn Main Thread/ANR (kể cả khi hệ thống chờ `apply()` lúc `onStop`), không có cơ chế xử lý lỗi I/O rõ ràng và thiếu đảm bảo tính nguyên tử. Jetpack DataStore khắc phục triệt để nhờ chạy bất đồng bộ trên Coroutines & Flow, cập nhật nguyên tử (atomic) và tách lỗi đọc/ghi qua `catch`. DataStore không thay thế SQL/Room và cũng không tự đồng bộ đám mây.',
    theory:
      'Jetpack DataStore là thế hệ kế nhiệm SharedPreferences: bất đồng bộ hoàn toàn (Coroutines/Flow), an toàn luồng, đảm bảo tính nhất quán dữ liệu và hỗ trợ kiểu mạnh (Proto DataStore).',
    examTip:
      'So sánh SharedPreferences vs DataStore: DataStore thắng ở Async/Flow, không chặn Main Thread, atomic transaction và xử lý lỗi an toàn.',
  },
  {
    id: 'MAD-DATA-16',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'Database', 'CRUD'],
    question:
      'Một tính năng ví điện tử cục bộ cần thực hiện hai lệnh liên tiếp trong SQLite/Room: trừ số dư ở bảng wallets và ghi lịch sử vào bảng transactions. Vì sao bắt buộc phải bọc cả hai thao tác trong một Transaction (ví dụ @Transaction)?',
    options: [
      'Để tạm tắt kiểm tra ràng buộc khóa ngoại giữa hai bảng trong lúc ghi nhằm rút ngắn thời gian thực thi từng câu lệnh SQL',
      'Để hai câu lệnh ghi được chạy song song trên hai luồng độc lập mà không bị khóa ghi của SQLite cản trở',
      'Để đảm bảo tính nguyên tử (Atomicity): cả hai thao tác cùng thành công hoặc cùng hoàn tác nếu gặp lỗi giữa chừng',
      'Để Room tự động chuyển hai câu lệnh sang chạy đồng bộ trên Main Thread nhằm đồng bộ ngay với trạng thái UI',
    ],
    correctIndex: 2,
    hint: 'Điều gì xảy ra nếu bước trừ số dư chạy xong nhưng ứng dụng gặp lỗi ngay trước bước ghi lịch sử? Tính chất nào trong ACID ngăn trạng thái dở dang này?',
    explanation:
      'Nếu không có Transaction, sự cố crash ứng dụng hoặc lỗi ràng buộc ở bước ghi bảng transactions sẽ để lại trạng thái sai lệch: tiền đã bị trừ ở wallets nhưng không có lịch sử giao dịch. Transaction đảm bảo tính nguyên tử (Atomicity — tất cả hoặc không gì cả) trong ACID, đồng thời gom nhiều lệnh ghi thành một lần đồng bộ đĩa. Transaction không tắt khóa ngoại, không chạy ghi song song và không đẩy truy vấn lên Main Thread.',
    theory:
      'Database Transaction đảm bảo tính nguyên tử (Atomicity) và nhất quán (Consistency) cho chuỗi thao tác CRUD liên quan, đồng thời tối ưu hiệu năng khi chèn/cập nhật hàng loạt.',
    examTip:
      'Thấy nhiều thao tác ghi phải "cùng thành công hoặc cùng thất bại" (hoặc chèn hàng loạt nhanh hơn) -> chọn Transaction / `@Transaction`.',
  },
  {
    id: 'MAD-DATA-17',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['SQLite', 'Database'],
    question:
      'Khi đánh chỉ mục (Index) cho một cột thường xuyên xuất hiện trong mệnh đề WHERE hoặc ORDER BY của bảng SQLite lớn, sự đánh đổi (trade-off) kỹ thuật nào cần cân nhắc?',
    options: [
      'Giảm nhẹ tốc độ truy vấn SELECT trên bảng nhỏ nhưng đổi lại thu gọn đáng kể dung lượng tệp cơ sở dữ liệu',
      'Cải thiện đồng thời cả tốc độ tìm kiếm lẫn tốc độ chèn hàng loạt nhưng không thể kết hợp cùng khóa ngoại',
      'Tăng tốc sắp xếp ORDER BY nhưng buộc mọi lệnh SELECT đều phải bọc trong Transaction để tránh hỏng cấu trúc cây',
      'Tăng tốc đáng kể thao tác đọc/tìm kiếm nhưng tốn thêm dung lượng lưu trữ và làm chậm lệnh ghi',
    ],
    correctIndex: 3,
    hint: 'Khi tạo thêm một cấu trúc cây B-Tree phụ để tra cứu nhanh hơn, chi phí bổ sung sẽ rơi vào không gian đĩa và nhóm thao tác CRUD nào?',
    explanation:
      'Index (dùng cấu trúc B-Tree trong SQLite) giúp tránh quét toàn bộ bảng (Full Table Scan), tăng tốc độ đọc/lọc/sắp xếp vượt trội. Tuy nhiên, mỗi chỉ mục chiếm thêm dung lượng lưu trữ và mỗi khi thực hiện INSERT, UPDATE hoặc DELETE trên bảng, SQLite đều phải cập nhật lại cấu trúc chỉ mục tương ứng khiến thao tác ghi chậm hơn. Index vẫn tương thích bình thường với khóa ngoại và không bắt buộc SELECT dùng Transaction.',
    theory:
      'Index tối ưu hiệu năng truy vấn đọc (SELECT/WHERE/JOIN) nhưng đánh đổi bằng dung lượng lưu trữ tăng thêm và chi phí cập nhật chỉ mục khi ghi dữ liệu.',
    examTip:
      'Quy tắc Index kinh điển: Đọc nhanh hơn <-> Ghi chậm hơn + tốn thêm dung lượng đĩa.',
  },
  {
    id: 'MAD-DATA-18',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Static Data', 'Room', 'Database'],
    question:
      'Đoạn mã cấu hình Room dưới đây áp dụng kỹ thuật gì và giải quyết bài toán nào cho Static Data kích thước lớn (ví dụ từ điển 50.000 từ)?',
    codeSnippet: `Room.databaseBuilder(
    context.applicationContext,
    DictionaryDatabase::class.java,
    "dictionary.db"
)
    .createFromAsset("database/dictionary_v1.db")
    .build()`,
    options: [
      'Tự động sao lưu ngược dữ liệu thay đổi từ người dùng vào thư mục assets/ để giữ lại khi cập nhật ứng dụng',
      'Khởi tạo sẵn CSDL (Pre-populated DB) bằng cách sao chép tệp .db đóng gói sẵn ở lần mở đầu thay vì chèn 50.000 dòng',
      'Mở trực tiếp tệp SQLite đóng gói trong thư mục assets/ ở chế độ chỉ đọc để tránh sao chép tốn dung lượng bộ nhớ trong thiết bị',
      'Chỉ nạp cấu trúc lược đồ bảng từ tệp assets/ rồi tải dần từng trang dữ liệu từ máy chủ khi người dùng tra cứu',
    ],
    correctIndex: 1,
    hint: 'Hãy so sánh chi phí lúc khởi chạy lần đầu giữa việc parse tệp JSON rồi chạy 50.000 lệnh INSERT với việc sao chép một tệp `.db` đã chuẩn bị sẵn.',
    explanation:
      'Phương thức `createFromAsset()` sao chép tệp SQLite đã được nạp dữ liệu sẵn từ thư mục `assets/` ra vùng cơ sở dữ liệu nội bộ của ứng dụng trong lần mở đầu tiên (Pre-populated Database). Cách này nhanh hơn nhiều so với parse JSON và chạy 50.000 lệnh INSERT lúc vừa cài app. Thư mục `assets/` trong gói APK là chỉ đọc nên không thể ghi ngược, và SQLite không mở trực tiếp tệp nén trong APK.',
    theory:
      'Pre-populated Database (`createFromAsset` / `createFromFile`) là kỹ thuật tối ưu cho bộ Static Data lớn có cấu trúc, giúp ứng dụng sẵn sàng truy vấn ngay lần khởi chạy đầu tiên.',
    examTip:
      'Nhìn thấy `.createFromAsset("...db")` trong Room -> nhận diện ngay kỹ thuật Pre-populated Database cho dữ liệu tĩnh lớn.',
  },
  {
    id: 'MAD-DATA-19',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Cache', 'Local Storage'],
    question:
      'Trong hệ thống caching hai tầng (ví dụ thư viện tải ảnh Coil/Glide), sự khác biệt cốt lõi giữa Memory Cache (như LruCache) và Disk Cache là gì?',
    options: [
      'Memory Cache chỉ lưu chuỗi cấu hình JSON nhẹ, còn Disk Cache chỉ dùng riêng để lưu tệp ảnh đã giải mã thành Bitmap',
      'Memory Cache bền vững qua các lần đóng ứng dụng nhờ bộ nhớ heap, còn Disk Cache tự dọn sạch khi người dùng xoay màn hình',
      'Memory Cache cần truy vấn qua SQLite nên độ trễ cao hơn, còn Disk Cache đọc trực tiếp từ vùng đệm đồ họa phần cứng GPU',
      'Memory Cache trên RAM truy xuất cực nhanh nhưng nhỏ và mất khi tiến trình bị hủy; Disk Cache chậm hơn nhưng lớn và bền vững qua các phiên',
    ],
    correctIndex: 3,
    hint: 'Hãy đối chiếu bản chất của RAM với bộ nhớ lưu trữ đĩa theo ba khía cạnh: tốc độ truy xuất, dung lượng khả dụng và tính bền vững khi app bị tắt.',
    explanation:
      'Caching đa tầng kết hợp thế mạnh của hai tầng: Memory Cache (LruCache trên RAM) truy xuất cực nhanh giúp cuộn danh sách 60fps mượt mà nhưng giới hạn theo heap và mất sạch khi tiến trình bị hủy; Disk Cache trên bộ nhớ thiết bị tuy chậm hơn RAM nhưng có dung lượng lớn và bền vững qua các lần khởi động lại. Memory Cache có thể giữ Bitmap đã giải mã, không truy vấn qua SQLite, còn Disk Cache không tự xóa lúc xoay màn hình.',
    theory:
      'Kiến trúc Cache hai tầng kết hợp Memory Cache (tốc độ cao, dung lượng nhỏ, bay hơi khi tắt tiến trình) và Disk Cache (bền vững trên đĩa, dung lượng lớn hơn, giảm gọi mạng).',
    examTip:
      'Thứ tự tra cứu chuẩn của hệ thống cache đa tầng: Memory Cache -> Disk Cache -> Network.',
  },
  {
    id: 'MAD-DATA-20',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Cache', 'Offline Data'],
    question:
      'Ứng dụng ngân hàng cần hiển thị số dư tài khoản chính xác nhất có thể khi người dùng mở màn hình, nhưng vẫn cho xem số dư gần nhất kèm cảnh báo nếu đang mất mạng. Chiến lược Caching nào phù hợp nhất?',
    options: [
      'Network-First: gọi máy chủ lấy số dư mới và cập nhật cache, chỉ dùng cache khi mất mạng hoặc lỗi',
      'Cache-First với TTL dài: ưu tiên trả số dư lưu cục bộ trước để giảm độ trễ và chỉ gọi mạng khi cache hết hạn',
      'Cache-Only kèm đồng bộ nền định kỳ mỗi giờ: màn hình luôn đọc từ bộ nhớ đệm và không gọi trực tiếp API số dư',
      'No-Cache hoàn toàn: luôn tải trực tiếp từ máy chủ và chặn hiển thị toàn bộ thông tin khi thiết bị ngoại tuyến',
    ],
    correctIndex: 0,
    hint: 'Với số dư tài khoản, độ chính xác tức thời quan trọng hơn tốc độ mở từ đệm, nhưng vẫn cần bản dự phòng lúc rớt mạng — nên ưu tiên nguồn nào trước?',
    explanation:
      'Với dữ liệu tài chính nhạy cảm như số dư tài khoản, độ tươi (freshness) là ưu tiên số một nên chiến lược Network-First là phù hợp nhất: luôn hỏi server trước, thành công thì cập nhật cache và hiển thị; khi mất mạng hoặc lỗi kết nối mới fallback về cache kèm cảnh báo bản gần nhất. Cache-First hay Cache-Only dễ hiển thị số dư cũ sai lệch, còn No-Cache lại không đáp ứng yêu cầu xem gần nhất lúc offline.',
    theory:
      'Network-First ưu tiên độ mới của dữ liệu và dùng cache làm phương án dự phòng khi offline; ngược lại Cache-First ưu tiên tốc độ và tiết kiệm băng thông cho dữ liệu ít biến động.',
    examTip:
      'Dữ liệu nhạy cảm độ tươi (số dư, giá vé, tồn kho) -> Network-First; dữ liệu ít đổi (bài viết, chi tiết danh mục) -> Cache-First.',
  },
  {
    id: 'MAD-DATA-21',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Cache', 'Cache Invalidation', 'Offline Data'],
    question:
      'Chiến lược Caching "Stale-While-Revalidate" (SWR) mang lại trải nghiệm người dùng tối ưu cho màn hình bảng tin (News Feed) nhờ cơ chế nào?',
    options: [
      'Chặn giao diện bằng trạng thái Loading cho tới khi tải xong dữ liệu mới từ máy chủ rồi mới xóa toàn bộ cache cũ',
      'Chỉ đọc dữ liệu từ cache khi còn hạn TTL và bỏ qua hoàn toàn bước gọi máy chủ để tiết kiệm tối đa lưu lượng mạng',
      'Hiển thị ngay dữ liệu cache sẵn có để UI phản hồi tức thì, đồng thời âm thầm gọi API nền làm mới cache và cập nhật UI',
      'Gửi đồng thời yêu cầu đọc cache và gọi API song song rồi hủy bỏ kết quả từ nguồn trả về sau để tránh vẽ lại giao diện hai lần',
    ],
    correctIndex: 2,
    hint: 'Hãy tách nghĩa từng phần của "Stale-While-Revalidate": người dùng nhìn thấy dữ liệu nào trước trong lúc tiến trình nền đang thực hiện việc gì?',
    explanation:
      'Stale-While-Revalidate kết hợp tốc độ hiển thị tức thì của Cache-First với khả năng cập nhật của Network-First: người dùng thấy ngay dữ liệu cache sẵn có (dù có thể hơi cũ) mà không phải chờ Loading, trong khi tầng Repository âm thầm gọi API nền để làm mới cache/DB và tự động cập nhật UI qua Flow. Chiến lược này không hủy kết quả mạng trả về sau và cũng không bỏ qua bước gọi mạng.',
    theory:
      'Stale-While-Revalidate trả về ngay bản sao cache để giảm thời gian chờ cảm nhận, đồng thời thực hiện revalidation bất đồng bộ ở nền để đảm bảo dữ liệu sớm được cập nhật mới.',
    examTip:
      'Cụm từ nhận diện SWR: "hiển thị ngay bản cache cũ + đồng thời âm thầm gọi mạng làm mới ở nền".',
  },
  {
    id: 'MAD-DATA-22',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Cache Invalidation', 'Cache'],
    question:
      'Quan sát cặp trao đổi HTTP dưới đây giữa ứng dụng di động và máy chủ. Cơ chế này giúp tối ưu quá trình Cache Invalidation như thế nào?',
    codeSnippet: `// Request từ Mobile Client
GET /api/v1/catalog HTTP/1.1
If-None-Match: "etag-8f3c2a"

// Response từ Server khi tài nguyên chưa thay đổi
HTTP/1.1 304 Not Modified
ETag: "etag-8f3c2a"`,
    options: [
      'Máy chủ vẫn gửi lại toàn bộ nội dung JSON danh mục kèm mã 304 để client tự so sánh từng trường trước khi quyết định ghi đè cache',
      'Máy chủ đối chiếu ETag khớp phiên bản hiện tại nên trả 304 không kèm body, tiết kiệm băng thông và giữ nguyên cache cũ',
      'Mã 304 báo hiệu phiên bản ETag cục bộ đã hỏng định dạng, buộc client xóa sạch cache hiện tại và gửi lại yêu cầu mới',
      'Header If-None-Match yêu cầu máy chủ chỉ nén phần chênh lệch (diff) của danh mục bằng GZIP rồi gửi xuống cho client',
    ],
    correctIndex: 1,
    hint: 'Mã trạng thái HTTP `304 Not Modified` cho biết tài nguyên trên server có đổi không, và phần thân phản hồi (response body) của nó chứa gì?',
    explanation:
      'ETag là mã định danh phiên bản nội dung do server cấp. Khi xác thực lại cache, client gửi header `If-None-Match` kèm ETag đang giữ; nếu tài nguyên chưa thay đổi, server trả `304 Not Modified` với phần thân rỗng (không truyền lại JSON hay bản diff) giúp tiết kiệm băng thông, đồng thời xác nhận client có thể tiếp tục tái sử dụng bản cache cục bộ hiện có.',
    theory:
      'Conditional GET dùng cặp header ETag / If-None-Match và mã phản hồi 304 Not Modified cho phép xác thực lại tính hợp lệ của cache mà không cần truyền lại toàn bộ dữ liệu khi nội dung không đổi.',
    examTip:
      'Nhớ bộ ba HTTP Caching: Server trả `ETag` -> Client gửi lại `If-None-Match` -> Nếu không đổi Server trả `304 Not Modified` (body rỗng).',
  },
  {
    id: 'MAD-DATA-23',
    topicId: 'MAD-DATA',
    difficulty: 'medium',
    keywords: ['Static Data', 'Preferences', 'Key-Value'],
    question:
      'Một ứng dụng có bộ dữ liệu tĩnh danh mục câu hỏi (khoảng 2MB) thỉnh thoảng được cập nhật hàng tháng trên máy chủ. Cách thiết kế nào kết hợp hiệu quả giữa Static Data và Key-Value Preferences để không tải thừa mỗi lần mở app?',
    options: [
      'Lưu `data_version` trong Preferences/DataStore; chỉ hỏi số phiên bản nhẹ từ server và tải lại gói 2MB khi có bản mới hơn',
      'Lưu trực tiếp toàn bộ chuỗi dữ liệu 2MB vào một khóa trong Preferences DataStore rồi ghi đè lại mỗi khi khởi động app',
      'Đặt TTL 24 giờ cho bộ nhớ đệm HTTP để ứng dụng tự động tải mới toàn bộ gói 2MB mỗi ngày dù nội dung chưa có sửa đổi',
      'Đóng gói cứng toàn bộ tệp câu hỏi trong thư mục assets/ và phát hành bản cập nhật mới lên kho ứng dụng mỗi khi cần sửa',
    ],
    correctIndex: 0,
    hint: 'Làm sao tách siêu dữ liệu phiên bản nhỏ gọn (vài byte) khỏi payload dữ liệu lớn (2MB) để chỉ tải lại khi máy chủ thực sự có bản mới?',
    explanation:
      'Lưu metadata nhẹ như `data_version` trong Preferences/DataStore cho phép ứng dụng chỉ gọi một endpoint kiểm tra phiên bản vài chục byte. Chỉ khi `remoteVersion > localVersion` ứng dụng mới tải gói 2MB, cập nhật vào DB/File cục bộ rồi mới nâng `localVersion`. Lưu 2MB vào Preferences gây chậm, đặt TTL 24 giờ vẫn tải thừa 29 ngày/tháng, còn đóng gói cứng trong assets/ buộc phải cập nhật app qua store.',
    theory:
      'Tách biệt metadata phiên bản (lưu trong Key-Value Preferences) khỏi payload dữ liệu tĩnh lớn (lưu trong DB/File) giúp cập nhật có chọn lọc và tránh lãng phí băng thông.',
    examTip:
      'Cập nhật Static Data theo chu kỳ: lưu `version` nhỏ trong Preferences, lưu payload lớn trong DB/File, chỉ tải khi `serverVersion > localVersion`.',
  },
  {
    id: 'MAD-DATA-24',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Room', 'Database', 'SQLite'],
    question:
      'Một lập trình viên tăng version của Room Database từ 2 lên 3 để thêm cột mới và giữ nguyên cấu hình dưới đây khi phát hành lên Google Play. Rủi ro nghiêm trọng nhất xảy ra với người dùng cập nhật từ phiên bản cũ là gì?',
    codeSnippet: `Room.databaseBuilder(context, AppDatabase::class.java, "app.db")
    .fallbackToDestructiveMigration()
    .build()`,
    options: [
      'Room tự động giữ nguyên các bảng hiện có, bỏ qua cột mới của version 3 và chỉ ghi cảnh báo vào Logcat lúc khởi chạy',
      'Room tự động sao chép dữ liệu cũ sang bảng tạm của version 3 nhưng làm giảm đáng kể tốc độ đọc SQLite ở lần mở đầu',
      'Do thiếu Migration(2, 3), Room xóa toàn bộ bảng cũ và tạo lại CSDL rỗng, làm mất dữ liệu cục bộ',
      'Hệ điều hành Android chặn quá trình cập nhật ứng dụng từ Google Play vì phát hiện lược đồ CSDL thay đổi không tương thích',
    ],
    correctIndex: 2,
    hint: 'Chú ý từ "Destructive" trong tên `fallbackToDestructiveMigration()` — Room sẽ xử lý các bảng hiện hữu thế nào khi không có `Migration(2, 3)`?',
    explanation:
      'Phương thức `fallbackToDestructiveMigration()` chỉ thích hợp lúc phát triển thử nghiệm hoặc cho CSDL đóng vai trò cache thuần có thể tải lại 100% từ server. Trên Production với dữ liệu người dùng tạo cục bộ, việc tăng version mà thiếu `Migration(2, 3)` khiến Room xóa sạch mọi bảng cũ và khởi tạo lại rỗng, gây mất dữ liệu nghiêm trọng. Room không tự bỏ qua cột mới, không tự sao chép dữ liệu và Google Play cũng không chặn cài đặt.',
    theory:
      'Trên môi trường Production, nâng cấp phiên bản lược đồ Room bắt buộc phải đi kèm lộ trình Migration tường minh (hoặc AutoMigration được kiểm thử kỹ) thay vì dùng `fallbackToDestructiveMigration()`.',
    examTip:
      'Thấy `fallbackToDestructiveMigration()` trên Production = báo động đỏ "xóa sạch bảng, mất toàn bộ dữ liệu cục bộ khi tăng version".',
  },
  {
    id: 'MAD-DATA-25',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Room', 'SQLite', 'Database', 'CRUD'],
    question:
      'Xét đoạn mã nâng cấp lược đồ (Schema Migration) trong Room từ phiên bản 1 lên 2 dưới đây. Vì sao mệnh đề `DEFAULT \'\'` lại đặc biệt quan trọng khi thêm cột `NOT NULL` vào bảng đang chứa dữ liệu cũ?',
    codeSnippet: `val MIGRATION_1_2 = object : Migration(1, 2) {
    override fun migrate(db: SupportSQLiteDatabase) {
        db.execSQL(
            "ALTER TABLE users ADD COLUMN phone TEXT NOT NULL DEFAULT ''"
        )
    }
}`,
    options: [
      'Vì Room yêu cầu mọi cột kiểu TEXT trong `@Entity` đều phải khai báo giá trị mặc định rỗng kể cả khi bảng chưa có hàng nào',
      'Vì thiếu mệnh đề DEFAULT khiến SQLite điền giá trị số nguyên 0 vào cột phone, gây lỗi sai kiểu dữ liệu lúc biên dịch',
      'Vì câu lệnh ALTER TABLE trong SQLite chỉ tự động tạo chỉ mục cho cột mới khi đi kèm giá trị DEFAULT hợp lệ trong truy vấn',
      'Vì các hàng cũ đã tồn tại chưa có giá trị cột mới; SQLite sẽ báo lỗi khi thêm cột NOT NULL nếu thiếu giá trị DEFAULT',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ về các bản ghi đã tồn tại trong bảng `users` từ version 1: khi thêm cột mới cấm `NULL`, SQLite cần điền giá trị nào cho những hàng cũ đó?',
    explanation:
      'Trong SQLite, khi chạy `ALTER TABLE ... ADD COLUMN` với ràng buộc `NOT NULL`, hệ quản trị bắt buộc phải có giá trị `DEFAULT` hợp lệ (khác NULL) để điền cho toàn bộ các hàng dữ liệu đã tồn tại trước đó. Nếu thiếu `DEFAULT`, câu lệnh SQL sẽ ném lỗi runtime ngay lúc nâng cấp khiến app crash. Điều này không nhằm tạo chỉ mục, không do lỗi biên dịch Kotlin và cũng không áp dụng bắt buộc cho cột cho phép NULL.',
    theory:
      'Khi viết SQLite/Room Migration thêm cột `NOT NULL` vào bảng hiện hữu, bắt buộc phải khai báo `DEFAULT` phù hợp với định nghĩa `@Entity` để bảo toàn dữ liệu cũ và tránh crash lúc nâng cấp.',
    examTip:
      'Luật sắt SQLite Migration: `ADD COLUMN ... NOT NULL` phải luôn đi kèm `DEFAULT <giá_trị>` khớp với Entity.',
  },
  {
    id: 'MAD-DATA-26',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Offline Data', 'Database', 'Room'],
    question:
      'Trong kiến trúc Offline-First theo nguyên tắc Single Source of Truth (SSOT), luồng dữ liệu chuẩn giữa Remote API, Local Database (Room) và UI Layer được tổ chức như thế nào?',
    options: [
      'UI Layer đọc dữ liệu trực tiếp từ API khi có mạng và chỉ chuyển sang truy vấn Room khi bắt gặp lỗi kết nối mạng',
      'UI Layer chỉ quan sát duy nhất Local DB qua Flow/LiveData; mọi phản hồi mới từ API đều ghi vào Local DB để tự phát lên UI',
      'Repository duy trì hai luồng dữ liệu song song từ API và Room để ViewModel tự trộn và chọn bản mới hơn hiển thị lên UI',
      'Mọi thao tác sửa đổi phải gửi lên API chờ mã 200 OK trước rồi cập nhật thẳng lên UI mà không ghi qua Local Database',
    ],
    correctIndex: 1,
    hint: '"Single Source of Truth" yêu cầu tầng giao diện chỉ lắng nghe đúng một nguồn chân lý duy nhất — nguồn đó là gì và tầng mạng cập nhật nó ra sao?',
    explanation:
      'Nguyên tắc Single Source of Truth (SSOT) trong Offline-First chỉ định Local Database (Room/SQLite) làm nguồn dữ liệu duy nhất cấp cho UI qua Flow/LiveData. Khi tầng mạng tải được dữ liệu mới từ API, Repository ghi vào Room và Room tự phát cập nhật lên UI. Nếu để UI đọc thẳng từ API hoặc để ViewModel tự trộn hai nguồn song song sẽ dễ gây lệch dữ liệu giữa các màn hình.',
    theory:
      'Trong Offline-First, Local Database đóng vai trò Single Source of Truth: UI chỉ lắng nghe Local DB, còn tầng Network chỉ có nhiệm vụ đồng bộ hóa và cập nhật Local DB.',
    examTip:
      'SSOT trong Offline-First = "Network ghi vào Local DB -> UI chỉ observe Local DB" (không để UI tự trộn 2 nguồn).',
  },
  {
    id: 'MAD-DATA-27',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Cache Invalidation', 'Cache', 'Local Storage'],
    question:
      'Trong tình huống nào dưới đây ứng dụng BẮT BUỘC phải thực hiện Manual Cache Invalidation ngay lập tức thay vì chờ bộ đếm TTL tự hết hạn?',
    options: [
      'Khi người dùng đăng xuất để chuyển tài khoản, hoặc ngay sau thao tác ghi/sửa/xóa làm thay đổi tài nguyên đang cache',
      'Mỗi khi người dùng xoay màn hình từ dọc sang ngang làm Activity bị hủy và khởi tạo lại toàn bộ theo vòng đời hệ điều hành',
      'Mỗi khi thiết bị tự động chuyển vùng kết nối từ Wi-Fi sang mạng di động 4G trong cùng một phiên đăng nhập hợp lệ',
      'Ngay sau khi người dùng cuộn qua danh sách hình ảnh tĩnh trong cùng phiên chạy để dọn sạch toàn bộ Disk Cache',
    ],
    correctIndex: 0,
    hint: 'Hãy cân nhắc hai ranh giới quan trọng: nguy cơ lộ dữ liệu riêng tư giữa các tài khoản trên cùng thiết bị và tính nhất quán ngay sau thao tác chỉnh sửa.',
    explanation:
      'Nếu không xóa sạch cache/DB riêng tư ngay khi Logout, người dùng đăng nhập tiếp theo trên cùng thiết bị có thể thấy dữ liệu cá nhân của tài khoản trước (lỗ hổng rò rỉ dữ liệu nghiêm trọng). Tương tự, sau khi thao tác ghi/sửa/xóa (POST/PUT/DELETE) thành công, phải vô hiệu hóa hoặc cập nhật cache liên quan ngay để UI không hiển thị trạng thái cũ. Xoay màn hình, đổi Wi-Fi sang 4G hay cuộn danh sách không làm mất hiệu lực logic của dữ liệu đệm.',
    theory:
      'Bên cạnh hết hạn tự động theo TTL, Manual Cache Invalidation là bắt buộc tại các ranh giới bảo mật (Logout/Switch Account) và ngay sau thao tác thay đổi dữ liệu (Write/Mutation).',
    examTip:
      'Hai thời điểm vàng phải xóa/vô hiệu hóa cache thủ công ngay lập tức: (1) Logout đổi tài khoản và (2) Sau khi ghi/sửa/xóa thành công.',
  },
  {
    id: 'MAD-DATA-28',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Offline Data', 'CRUD', 'Database'],
    question:
      'Ứng dụng ghi nhận đơn kiểm kho tại hiện trường cần cho phép nhân viên tạo và cập nhật phiếu ngay cả khi mất sóng nhiều giờ. Thiết kế hàng đợi đồng bộ (Sync Queue / Outbox Pattern) nào đảm bảo không mất dữ liệu và không tạo phiếu trùng lặp khi mạng chập chờn?',
    options: [
      'Lưu danh sách phiếu chưa gửi trong một MutableList trên ViewModel và thử gửi lại mỗi khi màn hình kiểm kho mở lại',
      'Ghi các chuỗi yêu cầu HTTP thô vào SharedPreferences rồi gửi song song toàn bộ ngay khi hệ thống báo có kết nối mạng',
      'Xếp mỗi thao tác vào WorkManager gọi thẳng endpoint POST với retry vô hạn mà không cần lưu bản ghi hay mã cục bộ',
      'Lưu bản ghi kèm trạng thái PENDING_SYNC và client UUID (idempotency key) vào Local DB, đồng bộ tuần tự ở nền rồi đánh dấu SYNCED',
    ],
    correctIndex: 3,
    hint: 'Để dữ liệu sống sót qua việc tắt app và tránh server tạo hai phiếu giống hệt nhau khi mạng rớt giữa lúc gửi, cần lưu bền vững kèm mã định danh nào?',
    explanation:
      'Lưu bản ghi cùng trạng thái `PENDING_SYNC` trong Local DB đảm bảo dữ liệu tồn tại bền vững ngay cả khi ứng dụng bị tắt hoặc thiết bị khởi động lại (khác với MutableList trên ViewModel sẽ mất khi process death). Gắn thêm client UUID / idempotency key và gửi tuần tự giúp server nhận diện yêu cầu retry do rớt mạng giữa chừng, tránh tạo phiếu trùng lặp — điều mà gửi song song từ SharedPreferences hay POST retry không mã định danh không đảm bảo được.',
    theory:
      'Outbox / Sync Queue bền vững trong Local DB kết hợp trạng thái đồng bộ (`PENDING_SYNC`/`SYNCED`) và Idempotency Key giúp ghi dữ liệu offline an toàn và chống trùng lặp khi retry.',
    examTip:
      'Bài toán ghi dữ liệu Offline an toàn luôn cần 3 mảnh ghép: Local DB bền vững + trạng thái `PENDING_SYNC` + Idempotency Key (UUID).',
  },
  {
    id: 'MAD-DATA-29',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Offline Data', 'Cache Invalidation', 'Database'],
    question:
      'Khi hai thiết bị cùng chỉnh sửa một tài liệu ở chế độ offline rồi đồng bộ lên máy chủ (Conflict Resolution), nhược điểm lớn nhất của chiến lược Last-Write-Wins (LWW) dựa trên đồng hồ cục bộ của thiết bị là gì và giải pháp chặt chẽ hơn là gì?',
    options: [
      'LWW buộc phải khóa cứng toàn bộ bảng SQLite khi đồng bộ khiến UI treo; giải pháp là tắt Transaction ở tầng Local DB',
      'LWW phải tải lại toàn bộ lịch sử chỉnh sửa của mọi thiết bị gây tốn mạng; giải pháp là nén gói đồng bộ bằng GZIP',
      'Đồng hồ thiết bị có thể lệch giờ (clock skew) làm bản cũ ghi đè bản mới; nên dùng kiểm soát phiên bản (version/ETag) từ server',
      'LWW không hoạt động ổn định khi thiết bị ngoại tuyến quá 24 giờ; giải pháp là ép đồng bộ lại đồng hồ hệ thống qua máy chủ NTP mỗi phút',
    ],
    correctIndex: 2,
    hint: 'Điều gì xảy ra nếu đồng hồ hệ thống trên một điện thoại chạy nhanh hơn thực tế 10 phút? Nên dùng nguồn phân xử phiên bản nào thay cho đồng hồ client?',
    explanation:
      'Không được tin cậy tuyệt đối đồng hồ thiết bị client để phân xử xung đột vì máy có thể lệch múi giờ hoặc người dùng tự chỉnh giờ (clock skew), dẫn đến bản cũ vô tình ghi đè bản mới (silent data loss). Dùng Optimistic Locking dựa trên số `version` hoặc `ETag` do máy chủ quản lý (server trả `409 Conflict` / `412 Precondition Failed` khi lệch phiên bản) giúp phát hiện xung đột chính xác để hợp nhất theo trường hoặc hỏi người dùng. Các vấn đề về Transaction, nén GZIP hay ngưỡng 24 giờ không phải gốc rễ của LWW.',
    theory:
      'Trong đồng bộ Offline-First, tránh dựa vào timestamp đồng hồ client để giải quyết xung đột; ưu tiên kiểm soát phiên bản do server cấp (version/ETag) kết hợp chiến lược merge hoặc thông báo xung đột rõ ràng.',
    examTip:
      'Bẫy kinh điển của Conflict Resolution: đồng hồ thiết bị có thể sai (clock skew) -> không tin client timestamp, hãy dùng server `version`/ETag.',
  },
  {
    id: 'MAD-DATA-30',
    topicId: 'MAD-DATA',
    difficulty: 'hard',
    keywords: ['Local Storage', 'Static Data', 'Cache', 'Preferences'],
    question:
      'Một lập trình viên lưu tệp cơ sở dữ liệu ghi chú cá nhân của người dùng vào thư mục `context.cacheDir` trên Android vì thấy không cần xin quyền lưu trữ. Đánh giá nào sau đây chính xác nhất về quyết định kiến trúc này?',
    options: [
      'Hợp lý vì `cacheDir` nằm trong vùng riêng tư của ứng dụng, không cần xin quyền và chỉ bị xóa khi gỡ cài đặt app',
      'Sai lầm nghiêm trọng vì `cacheDir` chỉ dành cho tệp tạm; hệ điều hành có quyền tự xóa khi bộ nhớ thấp, gây mất dữ liệu',
      'Chưa tối ưu hiệu năng vì `cacheDir` nằm trên phân vùng bộ nhớ ngoài dùng chung nên tốc độ đọc ghi chậm hơn `filesDir`',
      'Chấp nhận được nếu bật Auto Backup, vì hệ điều hành luôn ưu tiên sao lưu thư mục `cacheDir` lên đám mây trước `filesDir`',
    ],
    correctIndex: 1,
    hint: 'So sánh vòng đời giữa `filesDir` và `cacheDir`: hệ điều hành Android có toàn quyền làm gì với thư mục `cacheDir` khi điện thoại gần hết bộ nhớ?',
    explanation:
      'Cả `filesDir` (Internal Storage) và `cacheDir` đều là vùng riêng tư của ứng dụng và không cần xin runtime permission. Tuy nhiên, `cacheDir` chỉ dành cho tệp đệm tạm có thể tải hoặc tạo lại được, vì Android có quyền tự động xóa tệp trong `cacheDir` khi dung lượng thiết bị thấp và cũng loại trừ nó khỏi Auto Backup. Dữ liệu bền vững của người dùng bắt buộc phải lưu trong `filesDir` hoặc thư mục databases chuẩn.',
    theory:
      'Phân định rõ vòng đời lưu trữ cục bộ: Internal `filesDir`/`databases` cho dữ liệu bền vững riêng tư của app, `cacheDir` chỉ cho tệp đệm tạm có thể bị hệ điều hành thu hồi bất kỳ lúc nào.',
    examTip:
      'Tuyệt đối không lưu dữ liệu quan trọng vào `cacheDir` — hệ điều hành có quyền tự xóa `cacheDir` khi thiết bị thiếu dung lượng!',
  },
];
