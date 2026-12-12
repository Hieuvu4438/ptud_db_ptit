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
      'Cơ sở dữ liệu quan hệ SQLite kèm nhiều bảng chuẩn hóa để tách riêng từng tùy chọn cấu hình',
      'Lưu trữ dạng Key-Value như SharedPreferences, Jetpack DataStore (Android) hoặc UserDefaults (iOS)',
      'Tệp nhị phân lưu trên External Shared Storage để mọi ứng dụng khác có thể đọc và đồng bộ cùng lúc',
      'Bộ nhớ đệm RAM (LruCache) chỉ tồn tại trong phiên chạy để tối ưu tốc độ truy xuất thiết lập',
    ],
    correctIndex: 1,
    explanation:
      'SharedPreferences, Jetpack DataStore và UserDefaults được thiết kế chuyên biệt cho dữ liệu cấu hình nhỏ dạng cặp khóa-giá trị (Key-Value) cần tồn tại qua các lần khởi động lại. SQLite/Room quá cồng kềnh cho vài biến cấu hình đơn giản, External Shared Storage gây rủi ro quyền riêng tư, còn LruCache trên RAM sẽ mất sạch khi tiến trình ứng dụng bị đóng.',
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
      'Lưu toàn bộ danh sách thành một chuỗi JSON duy nhất trong SharedPreferences',
      'Tạo từng tệp văn bản riêng lẻ cho mỗi sản phẩm trong thư mục bộ nhớ đệm cacheDir',
      'Giữ toàn bộ dữ liệu trong biến Singleton trên bộ nhớ RAM của lớp Application',
      'Sử dụng cơ sở dữ liệu quan hệ cục bộ SQLite hoặc thư viện trừu tượng hóa Room',
    ],
    correctIndex: 3,
    explanation:
      'SQLite/Room hỗ trợ mô hình bảng quan hệ, khóa ngoại, lập chỉ mục và truy vấn lọc/sắp xếp hiệu quả trên tập dữ liệu lớn. Lưu chuỗi JSON khổng lồ vào SharedPreferences gây chậm và tốn RAM khi parse toàn bộ, lưu trong cacheDir có thể bị hệ điều hành xóa bất cứ lúc nào, còn biến Singleton trên RAM không bền vững khi ứng dụng bị tắt.',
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
      'Là cơ sở dữ liệu nhúng (embedded), không cần tiến trình máy chủ riêng, lưu toàn bộ trong tệp cục bộ và hỗ trợ giao dịch ACID',
      'Chạy như một dịch vụ máy chủ độc lập lắng nghe cổng TCP cục bộ để các ứng dụng chia sẻ kết nối đồng thời',
      'Lưu dữ liệu thuần dưới dạng tài liệu NoSQL không cần lược đồ bảng và không hỗ trợ ngôn ngữ truy vấn SQL chuẩn',
      'Tự động đồng bộ hóa dữ liệu hai chiều theo thời gian thực với máy chủ đám mây mà không cần viết tầng mạng',
    ],
    correctIndex: 0,
    explanation:
      'SQLite là thư viện C nhúng trực tiếp vào tiến trình ứng dụng (serverless, zero-configuration), lưu toàn bộ cơ sở dữ liệu trong một tệp đơn trên đĩa và tuân thủ đầy đủ tính chất ACID. SQLite không chạy dịch vụ TCP riêng, không phải CSDL NoSQL và không có tính năng tự đồng bộ đám mây sẵn.',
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
      'Activity, ContentProvider và BroadcastReceiver để phân phối truy vấn giữa các ứng dụng',
      'SQLiteOpenHelper, Cursor và ContentValues để ánh xạ thủ công từng cột dữ liệu',
      '@Entity đại diện cho bảng dữ liệu, @Dao định nghĩa phương thức CRUD và @Database giữ cấu hình cùng phiên bản CSDL',
      'Retrofit, OkHttp và Gson để tuần tự hóa bảng dữ liệu thành tệp JSON cục bộ',
    ],
    correctIndex: 2,
    explanation:
      'Kiến trúc Room xoay quanh 3 thành phần chính: @Entity mô tả lược đồ bảng trong SQLite, @Dao (Data Access Object) cung cấp các phương thức truy vấn/thêm/sửa/xóa, và lớp trừu tượng kế thừa RoomDatabase đánh dấu @Database làm điểm truy cập chính. SQLiteOpenHelper/Cursor là API cấp thấp cũ, còn Retrofit/OkHttp thuộc tầng mạng.',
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
      'Bản ghi cũ có cùng khóa chính sẽ bị thay thế bởi dữ liệu của bản ghi mới',
      'Room sẽ ném ngoại lệ SQLiteConstraintException và hủy bỏ toàn bộ thao tác chèn',
      'Room sẽ bỏ qua lặng lẽ bản ghi mới và giữ nguyên bản ghi cũ không thay đổi',
      'Room sẽ tự động sinh một khóa chính mới để chèn thêm thành hai bản ghi song song',
    ],
    correctIndex: 0,
    explanation:
      'Thuộc tính onConflict = OnConflictStrategy.REPLACE chỉ định SQLite thay thế hàng cũ bằng hàng mới khi xảy ra xung đột ràng buộc duy nhất/khóa chính. Ném ngoại lệ là hành vi mặc định của ABORT, bỏ qua lặng lẽ là hành vi của IGNORE, và Room không tự đổi khóa chính có sẵn để nhân đôi bản ghi.',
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
      'apply() mã hóa dữ liệu bằng AES-256 trước khi lưu, còn commit() lưu trực tiếp dạng văn bản thuần',
      'apply() chỉ ghi dữ liệu lên bộ nhớ RAM tạm thời, còn commit() mới ghi xuống bộ nhớ lưu trữ vĩnh viễn',
      'apply() ghi đồng bộ trên Main Thread và trả về boolean, còn commit() chạy bất đồng bộ ở nền',
      'apply() cập nhật bộ nhớ ngay lập tức rồi ghi xuống đĩa bất đồng bộ (không trả về kết quả), còn commit() ghi đồng bộ và trả về boolean',
    ],
    correctIndex: 3,
    explanation:
      'apply() cập nhật bản sao SharedPreferences trong bộ nhớ ngay lập tức và đẩy thao tác ghi tệp XML xuống đĩa bất đồng bộ nên không chặn UI Thread (trả về void). Ngược lại, commit() thực hiện ghi đĩa đồng bộ trực tiếp trên luồng gọi và trả về true/false cho biết thao tác thành công hay không; cả hai đều lưu dạng văn bản thuần và không tự mã hóa.',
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
      'Gọi REST API tải lại toàn bộ danh sách mỗi lần người dùng mở hộp thoại chọn địa chỉ',
      'Đóng gói sẵn tệp dữ liệu tĩnh trong thư mục assets/ hoặc res/raw/ của ứng dụng để đọc trực tiếp cục bộ',
      'Yêu cầu người dùng tự nhập tay mã vùng và tên tỉnh mỗi lần điền biểu mẫu',
      'Khởi chạy Background Service tải lại tệp danh mục định kỳ mỗi 15 phút để luôn giữ dữ liệu nóng',
    ],
    correctIndex: 1,
    explanation:
      'Dữ liệu tĩnh (Static Data) hiếm biến động nên được đóng gói sẵn trong ứng dụng (thư mục assets/, res/raw/ hoặc bundle tài nguyên trên iOS) để truy xuất tức thì không phụ thuộc mạng. Gọi API liên tục hay lập lịch tải mỗi 15 phút gây lãng phí băng thông, pin và làm chậm trải nghiệm không cần thiết.',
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
      'Thay thế hoàn toàn nhu cầu xác thực người dùng và mã hóa kết nối HTTPS với máy chủ',
      'Giảm độ trễ hiển thị, tiết kiệm băng thông mạng di động và giảm tải yêu cầu lặp lại lên máy chủ',
      'Đảm bảo dữ liệu cục bộ luôn đồng bộ tức thời theo thời gian thực mà không cần kiểm tra hạn dùng',
      'Loại bỏ hoàn toàn nhu cầu thiết kế trạng thái lỗi (Error State) và trạng thái tải (Loading State)',
    ],
    correctIndex: 1,
    explanation:
      'Caching lưu tạm kết quả truy xuất tốn kém (như phản hồi API hoặc ảnh đã tải) gần người dùng hơn, nhờ đó giảm thời gian chờ, tiết kiệm 4G/5G và giảm áp lực cho backend. Cache không thay thế bảo mật HTTPS, không tự đảm bảo dữ liệu luôn mới tuyệt đối (cần Cache Invalidation) và vẫn cần xử lý Loading/Error khi cache miss.',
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
      'Giới hạn số lượng kết nối HTTP tối đa được mở đồng thời khi làm mới dữ liệu nền',
      'Xóa toàn bộ cơ sở dữ liệu cục bộ mỗi khi ứng dụng chuyển từ Foreground sang Background',
      'Gắn mốc thời gian hiệu lực cho bản ghi cache; khi vượt quá thời hạn này, dữ liệu bị coi là hết hạn và cần tải mới',
      'Tự động nén dữ liệu cache theo thuật toán GZIP khi dung lượng bộ nhớ trống dưới 10%',
    ],
    correctIndex: 2,
    explanation:
      'TTL (Time-To-Live) xác định khoảng thời gian tối đa mà dữ liệu cache được phép sử dụng (ví dụ 5 phút hoặc 1 giờ). Khi kiểm tra thấy `now - cachedAt > ttl`, ứng dụng đánh dấu dữ liệu đã cũ (expired/stale) và tải lại từ nguồn gốc. Các phương án còn lại mô tả giới hạn kết nối, vòng đời ứng dụng hoặc nén dữ liệu, không phải TTL.',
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
      'Tắt hoàn toàn kết nối mạng của thiết bị để ngăn ứng dụng phát sinh chi phí truyền dữ liệu',
      'Chuyển toàn bộ nghiệp vụ xác thực mật khẩu và thanh toán sang xử lý cục bộ không cần máy chủ',
      'Ép buộc ứng dụng chỉ hiển thị màn hình lỗi chặn thao tác ngay khi tín hiệu Wi-Fi yếu đi',
      'Cho phép người dùng vẫn xem được dữ liệu đã lưu và thực hiện các thao tác cốt lõi khi mất mạng, rồi đồng bộ khi có mạng trở lại',
    ],
    correctIndex: 3,
    explanation:
      'Kết nối di động thường xuyên chập chờn (thang máy, tàu xe, vùng sóng yếu). Hỗ trợ Offline Data giúp trải nghiệm không bị đứt gãy: người dùng vẫn đọc được nội dung đã lưu cục bộ và thậm chí tạo/sửa dữ liệu chờ đồng bộ sau. Các tác vụ nhạy cảm như thanh toán vẫn cần xác nhận từ máy chủ, không chuyển hoàn toàn sang offline.',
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
      'Kiểm tra cú pháp SQL và ánh xạ bảng/cột ngay tại thời điểm biên dịch (compile-time), giảm mã lặp và hỗ trợ truy vấn phản ứng',
      'Thay thế hoàn toàn lõi cơ sở dữ liệu SQLite bằng hệ quản trị NoSQL lưu trữ trực tiếp dạng đối tượng Kotlin',
      'Cho phép chạy mọi câu lệnh truy vấn đọc/ghi nặng trực tiếp trên Main Thread mà không gây ảnh hưởng hiệu năng',
      'Tự động tạo các lớp Migration nâng cấp lược đồ cho mọi thay đổi phức tạp mà không cần kiểm thử lại dữ liệu',
    ],
    correctIndex: 0,
    explanation:
      'Room là lớp trừu tượng phía trên SQLite (không thay thế SQLite), nổi bật ở khả năng kiểm chứng câu lệnh @Query lúc biên dịch nhờ annotation processor/KSP, giúp bắt lỗi sai tên cột hay cú pháp SQL trước khi chạy app. Room mặc định cấm truy vấn trên Main Thread và các migration phức tạp vẫn cần lập trình viên định nghĩa hoặc kiểm thử cẩn thận.',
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
      'Lỗi Memory Leak do chưa đóng SQLiteDatabase; khắc phục bằng cách gọi db.close() ngay trước khi trả về Cursor',
      'Lỗi Deadlock giao dịch; khắc phục bằng cách bọc câu lệnh rawQuery vào trong beginTransaction()',
      'Lỗ hổng SQL Injection do nối chuỗi trực tiếp đầu vào; khắc phục bằng truy vấn tham số hóa dùng dấu ? và mảng selectionArgs',
      'Lỗi mất chỉ mục (Index Scan); khắc phục bằng cách chuyển toàn bộ tên cột sang chữ in hoa trong câu lệnh SQL',
    ],
    correctIndex: 2,
    explanation:
      'Việc ghép trực tiếp biến keyword do người dùng nhập vào chuỗi SQL cho phép kẻ tấn công chèn mã SQL độc hại (ví dụ `\' OR \'1\'=\'1`) gây SQL Injection. Cách khắc phục chuẩn là dùng truy vấn tham số hóa (`WHERE name = ?` kèm `arrayOf(keyword)`) hoặc dùng `@Query("... WHERE name = :keyword")` trong Room để hệ thống bind tham số an toàn.',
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
      'Đánh dấu thuộc tính đó bằng @Ignore để Room tự động lưu vào SharedPreferences thay thế',
      'Đổi lớp Entity thành @Embedded để SQLite tự động chuyển mọi kiểu đối tượng Java/Kotlin thành bảng mới',
      'Tắt kiểm tra kiểu biên dịch trong Gradle để SQLite lưu trực tiếp tham chiếu vùng nhớ của đối tượng',
      'Định nghĩa các hàm @TypeConverter chuyển đổi hai chiều sang kiểu nguyên thủy của SQLite và đăng ký qua @TypeConverters trên Database',
    ],
    correctIndex: 3,
    explanation:
      'SQLite chỉ lưu trữ các kiểu cơ bản như NULL, INTEGER, REAL, TEXT, BLOB. Room dùng cặp hàm đánh dấu @TypeConverter (đăng ký qua @TypeConverters) để chuyển đổi qua lại giữa kiểu phức tạp (như Date <-> Long timestamp) và kiểu SQLite hỗ trợ. @Ignore sẽ bỏ qua không lưu cột đó vào bảng, còn @Embedded chỉ dùng để trải phẳng các trường con của một lớp dữ liệu.',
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
      'Phương thức bắt buộc phải thêm từ khóa suspend ở đầu mới có thể biên dịch và chạy trên luồng nền',
      'Room tự động chạy truy vấn trên luồng nền và phát (emit) danh sách mới mỗi khi dữ liệu bảng products thay đổi',
      'Flow chỉ phát dữ liệu duy nhất một lần khi gọi rồi tự đóng kết nối, không phản ứng với thao tác Insert/Update sau đó',
      'Room sẽ tải toàn bộ dữ liệu từ REST API mỗi giây một lần để đẩy vào Flow cập nhật giao diện',
    ],
    correctIndex: 1,
    explanation:
      'Khi hàm @Query của Room trả về Flow<T> (hoặc LiveData<T>), Room tự tạo luồng dữ liệu phản ứng (reactive stream): truy vấn được thực thi bất đồng bộ trên background executor và tự động truy vấn lại rồi emit giá trị mới mỗi khi bảng liên quan bị sửa đổi. Do Flow vốn là nguồn lạnh (cold stream) được thu thập trong coroutine, hàm DAO trả về Flow không cần từ khóa suspend.',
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
      'DataStore hoạt động hoàn toàn bất đồng bộ với Kotlin Coroutines/Flow, đảm bảo an toàn giao dịch và xử lý lỗi I/O rõ ràng, không chặn Main Thread',
      'DataStore cho phép chạy trực tiếp các câu lệnh SQL JOIN phức tạp trên hàng triệu bản ghi nhanh hơn Room',
      'DataStore lưu trữ dữ liệu trực tiếp trên đám mây Google Drive nên không tốn dung lượng bộ nhớ thiết bị',
      'DataStore hoạt động hoàn toàn đồng bộ trên Main Thread để lập trình viên đọc giá trị tức thì không cần bất đồng bộ',
    ],
    correctIndex: 0,
    explanation:
      'SharedPreferences có nhiều hạn chế lịch sử: có API đồng bộ dễ gây chặn Main Thread/ANR (kể cả khi chờ `apply()` lúc `onStop`), không có cơ chế báo lỗi phân tích tệp an toàn và không đảm bảo an toàn kiểu dữ liệu. Jetpack DataStore khắc phục triệt để nhờ nền tảng Coroutines & Flow bất đồng bộ, cập nhật nguyên tử (atomic) và tách biệt lỗi đọc/ghi qua `catch`.',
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
      'Để bỏ qua bước kiểm tra khóa ngoại nhằm rút ngắn thời gian thực thi câu lệnh SQL',
      'Để hệ thống tự động mã hóa nội dung hai bảng trước khi ghi xuống bộ nhớ trong của thiết bị',
      'Để đảm bảo tính nguyên tử (Atomicity): cả hai thao tác cùng thành công hoặc cùng hoàn tác (rollback) nếu có lỗi giữa chừng',
      'Để cho phép hai câu lệnh chạy song song trên hai luồng độc lập nhằm bỏ qua khóa ghi của SQLite',
    ],
    correctIndex: 2,
    explanation:
      'Nếu không dùng Transaction, sự cố crash ứng dụng hoặc lỗi ràng buộc ở bước ghi bảng transactions sẽ để lại trạng thái sai lệch: tiền đã bị trừ ở bảng wallets nhưng không có lịch sử giao dịch. Transaction đảm bảo nguyên tắc "tất cả hoặc không gì cả" (Atomicity) trong ACID, đồng thời gom nhiều lệnh ghi thành một lần đồng bộ đĩa giúp tăng tốc độ đáng kể.',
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
      'Truy vấn SELECT chậm hơn một chút nhưng giảm dung lượng tệp cơ sở dữ liệu xuống một nửa',
      'Không còn sử dụng được khóa chính tự tăng (AUTOINCREMENT) trên bảng đã đánh chỉ mục',
      'Bắt buộc phải nâng phiên bản Android tối thiểu lên API 33 để SQLite hỗ trợ cấu trúc B-Tree',
      'Tăng tốc đáng kể thao tác đọc/tìm kiếm nhưng tốn thêm dung lượng lưu trữ và làm chậm thao tác INSERT, UPDATE, DELETE',
    ],
    correctIndex: 3,
    explanation:
      'Index (thường dùng cấu trúc B-Tree trong SQLite) giúp tránh quét toàn bộ bảng (Full Table Scan), tăng tốc độ đọc vượt trội. Tuy nhiên, mỗi chỉ mục chiếm thêm không gian lưu trữ và mỗi lần ghi (INSERT/UPDATE/DELETE) cơ sở dữ liệu đều phải cập nhật lại cây chỉ mục tương ứng, nên chỉ đánh index trên những cột thực sự thường xuyên lọc hoặc nối bảng.',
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
      'Tự động sao lưu dữ liệu người dùng lên thư mục assets/ mỗi khi có bản ghi mới được thêm vào',
      'Khởi tạo sẵn cơ sở dữ liệu (Pre-populated Database) bằng cách sao chép tệp .db đóng gói sẵn ở lần chạy đầu thay vì parse và chèn hàng chục nghìn dòng lúc mở app',
      'Đọc trực tiếp tệp cơ sở dữ liệu trong thư mục assets/ ở chế độ chỉ đọc mà không cần sao chép ra bộ nhớ trong',
      'Tải tệp cơ sở dữ liệu từ máy chủ từ xa thông qua đường dẫn tương đối trong lần gọi build() đầu tiên',
    ],
    correctIndex: 1,
    explanation:
      'Phương thức `createFromAsset()` sao chép tệp SQLite đã được nạp dữ liệu sẵn từ thư mục `assets/` vào vùng cơ sở dữ liệu nội bộ của ứng dụng trong lần mở đầu tiên. Cách này nhanh hơn gấp nhiều lần so với việc đóng gói tệp JSON khổng lồ rồi parse và chạy 50.000 câu lệnh INSERT khi người dùng vừa cài app.',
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
      'Memory Cache tồn tại vĩnh viễn sau khi tắt máy, còn Disk Cache tự xóa ngay khi người dùng chuyển màn hình',
      'Memory Cache dùng để lưu dữ liệu nhạy cảm như mật khẩu, còn Disk Cache chỉ dùng để lưu biến nguyên thủy',
      'Memory Cache chậm hơn vì phải đọc qua hệ thống tệp, còn Disk Cache truy cập trực tiếp từ thanh ghi CPU',
      'Memory Cache lưu trên RAM nên truy xuất cực nhanh nhưng dung lượng hạn chế và mất khi tiến trình bị hủy; Disk Cache chậm hơn nhưng lớn hơn và bền vững qua các lần khởi động lại',
    ],
    correctIndex: 3,
    explanation:
      'Caching đa tầng kết hợp thế mạnh của cả hai loại: tầng 1 Memory Cache (LruCache trên RAM) cho tốc độ micro-giây giúp cuộn danh sách 60fps mượt mà nhưng giới hạn theo heap và mất khi app bị kill; tầng 2 Disk Cache trên bộ nhớ thiết bị có dung lượng lớn hơn và giữ được tệp ảnh/response qua nhiều phiên chạy mà không phải tải lại từ mạng.',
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
      'Network-First: ưu tiên gọi máy chủ lấy số dư mới nhất và cập nhật cache, chỉ rơi về dữ liệu cache khi mất mạng hoặc lỗi kết nối',
      'Cache-Only: chỉ đọc dữ liệu từ bộ nhớ đệm cục bộ và không bao giờ gửi yêu cầu mạng lên máy chủ',
      'Cache-First với TTL 7 ngày: luôn dùng số dư cũ trong vòng 7 ngày mà không gọi mạng nếu cache còn dữ liệu',
      'No-Cache hoàn toàn: không lưu bất kỳ dữ liệu nào xuống máy để tránh hiển thị thông tin khi ngoại tuyến',
    ],
    correctIndex: 0,
    explanation:
      'Với dữ liệu tài chính nhạy cảm theo thời gian thực như số dư tài khoản, độ tươi (freshness) là ưu tiên hàng đầu nên chiến lược Network-First là phù hợp nhất: luôn hỏi server trước, thành công thì lưu đè cache và hiển thị; khi mất mạng mới fallback về cache kèm dấu hiệu cho biết dữ liệu là bản gần nhất. Cache-First 7 ngày hay Cache-Only dễ hiển thị số dư sai lệch nghiêm trọng.',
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
      'Chặn hoàn toàn màn hình bằng biểu tượng Loading cho tới khi tải xong dữ liệu mới rồi mới xóa dữ liệu cũ',
      'Xóa toàn bộ dữ liệu cũ trước khi gọi mạng để đảm bảo người dùng không bao giờ nhìn thấy bài viết đã lưu',
      'Hiển thị ngay dữ liệu cache sẵn có (dù có thể hơi cũ) để UI phản hồi tức thì, đồng thời âm thầm gọi API nền để làm mới cache và cập nhật lại UI',
      'Chỉ tải dữ liệu mới khi người dùng gỡ và cài đặt lại ứng dụng từ kho ứng dụng',
    ],
    correctIndex: 2,
    explanation:
      'Stale-While-Revalidate kết hợp tốc độ hiển thị tức thì của Cache-First với khả năng tự làm mới dữ liệu của Network-First. Người dùng thấy ngay nội dung cũ đã lưu mà không phải nhìn màn hình trắng, trong khi tầng Repository âm thầm gọi API nền để cập nhật CSDL/Cache và tự động đẩy bản mới lên UI qua Flow/StateFlow.',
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
      'Server bắt buộc phải gửi lại toàn bộ JSON danh mục mới để client tự so sánh từng trường dữ liệu',
      'Server kiểm tra thẻ ETag khớp với phiên bản hiện tại nên trả về mã 304 không kèm body, giúp tiết kiệm băng thông và xác nhận cache cục bộ vẫn hợp lệ',
      'Client thông báo cho server xóa vĩnh viễn tài nguyên /catalog vì bộ nhớ cache trên điện thoại đã đầy',
      'Mã 304 báo hiệu lỗi xác thực phiên đăng nhập, buộc client phải xóa toàn bộ Local Storage và đăng nhập lại',
    ],
    correctIndex: 1,
    explanation:
      'ETag là mã định danh phiên bản (thường là hash nội dung) do server cấp. Khi cache hết hạn TTL, client gửi kèm header `If-None-Match` chứa ETag đang giữ; nếu tài nguyên trên server chưa đổi, server trả `304 Not Modified` với phần thân rỗng (không tốn băng thông tải lại payload lớn) và client tiếp tục tái sử dụng bản cache hiện có.',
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
      'Lưu phiên bản dữ liệu hiện tại (ví dụ data_version) trong Preferences/DataStore; mỗi lần kiểm tra chỉ so sánh số phiên bản nhẹ từ server và chỉ tải lại gói 2MB khi phiên bản mới lớn hơn',
      'Lưu trực tiếp toàn bộ chuỗi dữ liệu 2MB vào một khóa duy nhất trong SharedPreferences và ghi đè mỗi khi khởi động app',
      'Bắt buộc phát hành phiên bản mới lên Google Play và App Store mỗi khi sửa một lỗi chính tả nhỏ trong danh mục',
      'Không lưu cục bộ bất kỳ phiên bản nào mà luôn tải tệp 2MB về bộ nhớ RAM mỗi lần người dùng mở ứng dụng',
    ],
    correctIndex: 0,
    explanation:
      'Lưu metadata nhẹ như `catalog_version` hoặc `last_updated_hash` trong Preferences/DataStore cho phép client chỉ gọi một endpoint kiểm tra phiên bản vài chục byte. Chỉ khi phát hiện `remoteVersion > localVersion` ứng dụng mới tải gói dữ liệu 2MB, cập nhật vào CSDL/tệp cục bộ rồi mới nâng giá trị `localVersion` sau khi cập nhật thành công.',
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
      'Ứng dụng sẽ tự động sao chép dữ liệu cũ sang bảng mới nhưng làm giảm 50% tốc độ đọc SQLite',
      'Room sẽ bỏ qua cột mới thêm ở version 3 và tiếp tục chạy bằng lược đồ cũ của version 2',
      'Do không cung cấp Migration(2, 3), Room sẽ xóa toàn bộ các bảng cũ và tạo lại CSDL trống, làm mất toàn bộ dữ liệu người dùng đã lưu cục bộ',
      'Hệ điều hành Android sẽ chặn không cho cài đặt bản cập nhật vì xung đột chữ ký lược đồ CSDL',
    ],
    correctIndex: 2,
    explanation:
      'Phương thức `fallbackToDestructiveMigration()` chỉ nên dùng trong giai đoạn phát triển thử nghiệm hoặc cho CSDL đóng vai trò cache thuần có thể tải lại 100% từ server. Trên Production với dữ liệu người dùng tạo cục bộ (ghi chú, giỏ hàng offline, bản nháp), thiếu `Migration(2, 3)` khiến Room xóa sạch mọi bảng và khởi tạo lại rỗng, gây mất dữ liệu nghiêm trọng.',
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
      'Vì Room chỉ cho phép lưu kiểu TEXT nếu có giá trị mặc định là chuỗi rỗng ở mọi phiên bản',
      'Vì không có DEFAULT thì SQLite sẽ tự động điền giá trị 0 kiểu số nguyên gây lỗi biên dịch Kotlin',
      'Vì mệnh đề DEFAULT giúp câu lệnh ALTER TABLE tự động tạo thêm chỉ mục tìm kiếm cho cột phone',
      'Vì các bản ghi cũ đã tồn tại trong bảng users chưa có giá trị cho cột phone; trong SQLite lệnh ADD COLUMN với ràng buộc NOT NULL sẽ thất bại nếu thiếu giá trị DEFAULT hợp lệ',
    ],
    correctIndex: 3,
    explanation:
      'Trong SQLite, khi dùng `ALTER TABLE ... ADD COLUMN` với ràng buộc `NOT NULL`, hệ quản trị bắt buộc phải biết gán giá trị gì cho các hàng dữ liệu đã có sẵn trước đó. Nếu thiếu `DEFAULT`, câu lệnh SQL sẽ ném lỗi runtime ngay khi chạy migration, khiến ứng dụng crash ngay khi người dùng vừa cập nhật.',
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
      'UI Layer lấy dữ liệu trực tiếp từ API khi có mạng và chỉ chuyển sang truy vấn Room khi bắt gặp ngoại lệ IOException',
      'UI Layer chỉ quan sát (observe) duy nhất Local Database qua Flow/LiveData; mọi phản hồi mới từ API đều được ghi vào Local Database rồi tự động phát cập nhật lên UI',
      'Repository giữ hai bản sao danh sách song song trên RAM và để Activity tự trộn dữ liệu giữa API với Room',
      'Mọi thao tác sửa đổi của người dùng phải gửi lên API thành công trước, không bao giờ được ghi vào Room trước khi có phản hồi 200 OK',
    ],
    correctIndex: 1,
    explanation:
      'Nguyên tắc Single Source of Truth (SSOT) quy định chỉ có một nguồn dữ liệu chân lý duy nhất cung cấp cho UI — trong ứng dụng Offline-First đó chính là Local Database (Room/SQLite). Khi Repository gọi mạng lấy dữ liệu mới về, nó ghi vào Room; Room tự kích hoạt Flow đẩy trạng thái mới lên UI. Thiết kế này loại bỏ tình trạng hai màn hình hiển thị dữ liệu lệch nhau.',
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
      'Khi người dùng đăng xuất (Logout) để chuyển tài khoản khác, hoặc ngay sau khi thao tác ghi (POST/PUT/DELETE) làm thay đổi tài nguyên đang được cache',
      'Mỗi khi người dùng xoay màn hình điện thoại từ dọc sang ngang (Configuration Change)',
      'Mỗi khi người dùng chuyển từ kết nối Wi-Fi sang mạng di động 4G nhưng vẫn giữ nguyên phiên đăng nhập',
      'Khi ứng dụng vừa tải xong danh sách hình ảnh tĩnh trong cùng một phiên cuộn danh sách',
    ],
    correctIndex: 0,
    explanation:
      'Nếu không xóa sạch cache/DB riêng tư ngay lúc Logout, người dùng đăng nhập tiếp theo trên cùng thiết bị có thể nhìn thấy dữ liệu cá nhân của tài khoản trước (lỗ hổng rò rỉ dữ liệu nghiêm trọng). Tương tự, sau khi người dùng sửa hồ sơ hay xóa đơn hàng (mutation), cần làm mới hoặc vô hiệu hóa cache liên quan ngay lập tức để UI không hiển thị trạng thái cũ gây bối rối.',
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
      'Giữ danh sách thao tác chưa gửi trong một MutableList trên ViewModel và thử gửi lại khi màn hình được mở lại',
      'Lưu các yêu cầu HTTP thô vào SharedPreferences không theo thứ tự và gửi song song toàn bộ ngay khi phát hiện có sóng',
      'Dùng WorkManager gọi lại endpoint POST vô hạn lần mà không cần lưu bản ghi cục bộ hay định danh duy nhất',
      'Lưu bản ghi cùng trạng thái PENDING_SYNC và mã định danh bất biến (client UUID / idempotency key) vào Local DB, sau đó đồng bộ tuần tự qua tác vụ nền và đánh dấu SYNCED khi server xác nhận',
    ],
    correctIndex: 3,
    explanation:
      'Lưu trạng thái `PENDING_SYNC` trong Local DB đảm bảo dữ liệu sống sót ngay cả khi tắt app hay hết pin (khác với MutableList trên ViewModel sẽ mất khi process death). Gắn thêm client UUID / idempotency key giúp server nhận diện yêu cầu retry do rớt mạng giữa chừng mà không tạo ra hai phiếu kiểm kho trùng nhau.',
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
      'LWW không thể lưu trữ trên SQLite; giải pháp thay thế là chỉ cho phép ứng dụng hoạt động ở chế độ chỉ đọc',
      'LWW tốn quá nhiều băng thông vì phải tải lại toàn bộ CSDL; giải pháp là dùng SharedPreferences lưu khóa chính',
      'Đồng hồ trên thiết bị có thể bị sai lệch múi giờ hoặc người dùng chỉnh tay (clock skew) làm bản cũ ghi đè nhầm bản mới; giải pháp chặt chẽ hơn là kiểm soát phiên bản lạc quan bằng số version/ETag từ server hoặc hợp nhất theo trường',
      'LWW luôn làm hỏng cấu trúc chỉ mục B-Tree của Room; giải pháp là tắt hoàn toàn Transaction khi đồng bộ',
    ],
    correctIndex: 2,
    explanation:
      'Không bao giờ được tin cậy tuyệt đối đồng hồ thiết bị client để phân xử xung đột vì thiết bị có thể chạy nhanh/chậm hoặc bị người dùng chỉnh giờ thủ công (clock skew), dẫn đến ghi đè dữ liệu thầm lặng (silent data loss). Dùng Optimistic Locking với `version` / `ETag` do máy chủ quản lý (ví dụ server trả `409 Conflict` / `412 Precondition Failed` khi phiên bản không khớp) giúp phát hiện xung đột chính xác để hợp nhất hoặc hỏi người dùng.',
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
      'Hoàn toàn đúng chuẩn vì `cacheDir` được mã hóa phần cứng tự động và không bao giờ bị xóa trừ khi gỡ ứng dụng',
      'Sai lầm nghiêm trọng vì `cacheDir` chỉ dành cho tệp đệm tạm có thể tái tạo; hệ điều hành có quyền tự động xóa tệp trong `cacheDir` khi bộ nhớ thiết bị thấp, dẫn đến mất dữ liệu người dùng',
      'Chỉ sai về hiệu năng vì `cacheDir` nằm trên thẻ nhớ ngoài nên đọc chậm hơn bộ nhớ trong của ứng dụng',
      'Hợp lý nếu bật cờ sao lưu đám mây, vì hệ điều hành luôn ưu tiên sao lưu `cacheDir` lên Google Drive trước `filesDir`',
    ],
    correctIndex: 1,
    explanation:
      'Cả `filesDir` (Internal Storage) và `cacheDir` đều là vùng riêng tư của ứng dụng và không cần xin runtime permission. Tuy nhiên, `cacheDir` chỉ dùng cho dữ liệu tạm thời/cache có thể tải hoặc sinh lại (như ảnh thu nhỏ, phản hồi HTTP), bởi Android sẽ tự động dọn `cacheDir` khi dung lượng máy cạn kiệt. Dữ liệu bền vững của người dùng phải đặt trong `filesDir` hoặc thư mục databases chuẩn.',
    theory:
      'Phân định rõ vòng đời lưu trữ cục bộ: Internal `filesDir`/`databases` cho dữ liệu bền vững riêng tư của app, `cacheDir` chỉ cho tệp đệm tạm có thể bị hệ điều hành thu hồi bất kỳ lúc nào.',
    examTip:
      'Tuyệt đối không lưu dữ liệu quan trọng vào `cacheDir` — hệ điều hành có quyền tự xóa `cacheDir` khi thiết bị thiếu dung lượng!',
  },
];
