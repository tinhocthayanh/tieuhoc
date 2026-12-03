window.QUIZ_LESSON_DATA = {
  id: "lv1_gm2",
  level: 1,
  code: "GM2",
  title: {
    training: "LV1-GM2-TRAINING",
    testing: "LV1-GM2-TESTING"
  },
  fileName: {
    training: "GM2_TR_LV1",
    testing: "GM2_Test_LV1"
  },
  totalTime: 50 * 60,
  questions: [
  { 
    id: 1, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Ứng dụng (App)", 
      "Ứng dụng (Application)", 
      "Ứng dụng máy tính để bàn (Desktop Application)"
    ], 
    right: [ 
      { label: "Được thiết kế cho một mục đích và một chức năng duy nhất. Phiên bản nhẹ của ứng dụng phần mềm thường được thiết kế để chạy trên điện thoại thông minh và máy tính bảng, nhưng có một số cũng chạy trên máy tính xách tay", capacity: 1 }, 
      { label: "Phải được cài đặt trên máy tính trước khi có thể chạy", capacity: 1 }, 
      { label: "Được thiết kế để thực hiện nhiều chức năng khác nhau", capacity: 1 } 
    ], 
    correctMap: [0, 2, 1] 
  },
  { 
    id: 2, 
    type: "group_tf", 
    question: "Những thiết bị nào sau đây là thiết bị ngoại vi? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Chuột (Mouse)", isTrue: true }, 
      { text: "Bàn phím (Keyboard)", isTrue: true }, 
      { text: "Máy ảnh (Camera)", isTrue: true },
      { text: "Máy in (Printer)", isTrue: true },
      { text: "Màn hình cảm ứng (Touchscreen)", isTrue: false },
      { text: "Máy tính bảng (Tablet)", isTrue: false },
      { text: "Điện thoại thông minh (Smartphone)", isTrue: false }
    ] 
  },
  { 
    id: 3, 
    type: "group_tf", 
    question: "Phương pháp nào sau đây được sử dụng để khởi động ứng dụng đã cài đặt trên máy tính để bàn? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Nhấp chuột phải vào biểu tượng của chương trình trên thanh Taskbar và chọn Open", isTrue: true }, 
      { text: "Nhấp đúp chuột vào biểu tượng lối tắt của chương trình trên màn hình nền (Desktop)", isTrue: true }, 
      { text: "Chọn tất cả các biểu tượng lối tắt trên màn hình và nhấn Enter trên bàn phím", isTrue: false }
    ] 
  },
  { 
    id: 4, 
    type: "group_tf", 
    question: "Vị trí nào sau đây là nơi tốt nhất để sạc pin điện thoại thông minh?", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Trên bề mặt phẳng, nơi không có thức ăn, chất lỏng hoặc nhiệt độ quá cao", isTrue: true }, 
      { text: "Dưới chăn của một chiếc giường", isTrue: false }, 
      { text: "Trên sàn nhà bằng cách sử dụng bộ sạc của người lạ", isTrue: false }
    ] 
  },
  { 
    id: 5, 
    type: "multiple", 
    question: "Tùy chọn nào sau đây là những cách có thể sử dụng để kết nối máy tính bảng (Tablet) với internet?", 
    options: [
      "Sử dụng kết nối wifi công cộng", 
      "Cắm cáp ethernet vào thiết bị và tường", 
      "Sử dụng gói dữ liệu từ nhà cung cấp dịch vụ di động"
    ], 
    answer: [0, 2] 
  },
  { 
    id: 6, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Trò đùa (Trolling)", 
      "Cộng đồng kỹ thuật số (Digital Community)", 
      "Quyền riêng tư (Privacy)"
    ], 
    right: [ 
      { label: "Mức độ bảo vệ mà người dùng có khi sử dụng internet, đặc biệt là về dữ liệu riêng tư hoặc nhạy cảm", capacity: 1 }, 
      { label: "Cố ý quấy rối người khác bằng cách đăng trực tuyến bình luận xúc phạm, không liên quan hoặc có hại", capacity: 1 }, 
      { label: "Một nhóm người giao tiếp bằng cách sử dụng internet, thường là với mục đích hoặc mối quan tâm chung", capacity: 1 } 
    ], 
    correctMap: [1, 2, 0] 
  },
  { 
    id: 7, 
    type: "single", 
    question: "Một công dân kỹ thuật số tiêu cực (Negative digital citizen) có thể làm gì?", 
    options: [
      "Bảo vệ thông tin nhạy cảm hoặc thông tin cá nhân trong khi sử dụng internet", 
      "Báo cáo đe dọa trực tuyến cho một người lớn", 
      "Viết bình luận gây tổn thương về ai đó trực tuyến"
    ], 
    answer: 2 
  },
  { 
    id: 8, 
    type: "single", 
    question: "Bạn nhận được email từ một người gửi không xác định nói rằng bạn đã giành được giải thưởng và yêu cầu bạn trả lời kèm theo tên, địa chỉ và số điện thoại của bạn. Điều an toàn nhất để làm tiếp theo là gì?", 
    options: [
      "Nói với một người lớn rằng bạn đã nhận được một email giống như một trò lừa đảo", 
      "Trả lời người gửi bằng một tin nhắn yêu cầu thêm thông tin", 
      "Trả lời người gửi với thông tin được yêu cầu"
    ], 
    answer: 0 
  },
  { 
    id: 9, 
    type: "group_tf", 
    question: "Tùy chọn nào sau đây là ĐÚNG? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Trực tuyến là mãi mãi", isTrue: true }, 
      { text: "Bạn có thể xóa vĩnh viễn các tin nhắn độc hại hoặc các bài đăng trên mạng xã hội khỏi internet", isTrue: false }, 
      { text: "Thông tin cá nhân như địa chỉ và số điện thoại không nên được đăng trực tuyến", isTrue: true },
      { text: "Bạn nên gửi tin nhắn riêng cho bạn cùng lớp bằng mật khẩu của mình trong trường hợp bạn quên mật khẩu", isTrue: false }
    ] 
  },
  { 
    id: 10, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Trang Web (Web Page)", 
      "Công cụ tìm kiếm (Search Engine)", 
      "Nghiên cứu (Research)"
    ], 
    right: [ 
      { label: "Thu thập thông tin về một chủ đề", capacity: 1 }, 
      { label: "Một chương trình hoặc phần mềm được sử dụng để tìm kiếm thông tin, thường là trên World Wide Web", capacity: 1 }, 
      { label: "Tài liệu siêu văn bản có thể được hiển thị bằng trình duyệt web", capacity: 1 } 
    ], 
    correctMap: [2, 1, 0] 
  },
  { 
    id: 11, 
    type: "single", 
    question: "Bạn có thể tìm thấy URL của một trang web ở đâu để có thể sao chép và dán?", 
    options: [
      "Một tab mới", 
      "Một cửa sổ mới", 
      "Trong thanh địa chỉ"
    ], 
    answer: 2 
  },
  { 
    id: 12, 
    type: "multiple", 
    question: "Bạn có thể sử dụng thông tin nào để kiểm tra độ tin cậy của một trang web?", 
    options: [
      "Tác giả (Author)", 
      "Ngày (Date)", 
      "Tiêu đề (Title)", 
      "Cách trình bày (Layout)"
    ], 
    answer: [0, 1, 2] 
  },
  { 
    id: 13, 
    type: "single", 
    question: "Mục đích của việc sử dụng dấu trang/mục yêu thích (Bookmarks/favorites) là gì?", 
    options: [
      "Đây là một cách nhanh chóng để lưu URL và quay lại trang web sau", 
      "Nó giúp việc in URL của một trang web trở nên dễ dàng hơn", 
      "Đó là cách tốt nhất để chia sẻ URL với bạn cùng lớp hoặc giáo viên"
    ], 
    answer: 0 
  },
  { 
    id: 14, 
    type: "single", 
    question: "Tùy chọn nào sau đây là ví dụ về một ứng dụng web (Web application) là gì?", 
    options: [
      "Một chương trình email như Gmail, Yahoo, Hotmail", 
      "Một trò chơi được tải xuống trên máy tính để bàn", 
      "Trang web của một trường học"
    ], 
    answer: 0 
  },
  { 
    id: 15, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Trình chiếu (Presentation)", 
      "Định dạng (Formatting)", 
      "Phông chữ (Font)", 
      "Hình ảnh (Image)",
      "Tài liệu (Document)"
    ], 
    right: [ 
      { label: "Một tập hợp các ký tự kiểu chữ hoặc văn bản có thể in hoặc hiển thị được; xác định hình dạng, kích thước và sự xuất hiện của các chữ cái, số và các ký tự đặc biệt", capacity: 1 }, 
      { label: "Một phần mềm được sử dụng để hiển thị thông tin trong trình chiếu", capacity: 1 }, 
      { label: "Một loại tập tin được tạo bởi một phần mềm ứng dụng; có thể được thao tác bởi ứng dụng đó", capacity: 1 },
      { label: "Các thông tin sẽ được trông như thế nào trên bản in hoặc hiển thị trên màn hình", capacity: 1 },
      { label: "Một hình ảnh hoặc đồ hoạ được lưu trữ dưới dạng điện tử", capacity: 1 }
    ], 
    correctMap: [1, 3, 0, 4, 2] 
  },
  { 
    id: 16, 
    type: "single", 
    question: "Trong tình huống nào thì một tài liệu (Document) sẽ hữu ích hơn một bản trình chiếu (Presentation)?", 
    options: [
      "Viết một bài luận cho trường học", 
      "Gửi tin nhắn văn bản cho một nhóm người", 
      "Phát biểu trước khán giả"
    ], 
    answer: 0 
  },
  { 
    id: 17, 
    type: "match", 
    question: "Hãy ghép từng thuật ngữ với cách sử dụng thích hợp.", 
    left: [
      "Tab", 
      "Caps Lock", 
      "Esc", 
      "Enter/Return",
      "Backspace/Delete"
    ], 
    right: [ 
      { label: "Một phím trên bàn phím dùng để di chuyển giữa các mục hoặc di chuyển về phía trước 5 ký tự (tùy thuộc vào nhiệm vụ)", capacity: 1 }, 
      { label: "Một phím trên bàn phím dùng để đưa con trỏ đến đầu dòng tiếp theo, cũng có thể được sử dụng để thực hiện một lệnh hoặc hoạt động", capacity: 1 }, 
      { label: "Một phím trên bàn phím dùng để máy tính có thể nhập các chữ cái viết hoa liên tục", capacity: 1 },
      { label: "Một phím ở trên cùng bên trái của bàn phím máy tính; cho phép người dùng hủy bỏ hoặc đóng một hoạt động", capacity: 1 },
      { label: "Một phím trên bàn phím dùng để xóa bất kỳ ký tự nào trước / sau vị trí hiện tại của con trỏ", capacity: 1 }
    ], 
    correctMap: [0, 2, 3, 1, 4] 
  },
  { 
    id: 18, 
    type: "single", 
    question: "Lời chào nào dưới đây sẽ thích hợp nhất khi học sinh gửi email cho người bạn thân nhất của họ?", 
    options: [
      "Thưa giáo sư, (Dear Professor,)", 
      "Chào! Thế nào rồi? (Hey! How's it going?)", 
      "Có phải là Xuân không? (Is this Xuan?)"
    ], 
    answer: 1 
  },
  { 
    id: 19, 
    type: "multiple", 
    question: "Tùy chọn nào sau đây là ví dụ về truyền thông kỹ thuật số (Digital communication)?", 
    options: [
      "Thư điện tử (Email)", 
      "Thư viết tay được gửi qua đường bưu điện", 
      "Trò chuyện video (Video chat)"
    ], 
    answer: [0, 2] 
  },
  { 
    id: 20, 
    type: "single", 
    question: "Hình thức giao tiếp kỹ thuật số hiệu quả nhất để liên hệ với bộ phận hỗ trợ khách hàng và đặt câu hỏi là gì?", 
    options: [
      "Viết một bức thư (Write a Letter)", 
      "Hội nghị truyền hình (Video Conferencing)", 
      "Trò chuyện trực tiếp (Live Chat)"
    ], 
    answer: 2 
  },
  { 
    id: 21, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Người nhận (Recipient)", 
      "Lời chào (Greeting)", 
      "Nội dung thư (Message Body)", 
      "Dòng chủ đề (Subject Line)"
    ], 
    right: [ 
      { label: "Người nhận thư (địa chỉ email bạn nhập vào trường To)", capacity: 1 }, 
      { label: "Điều đầu tiên được đọc trong một cuộc giao tiếp; có thể không chính thức hoặc trang trọng tùy thuộc vào đối tượng", capacity: 1 }, 
      { label: "Nơi bạn nhập thông điệp thực sự bạn muốn gửi", capacity: 1 }, 
      { label: "Nêu chủ đề của email bằng vài từ", capacity: 1 } 
    ], 
    correctMap: [0, 1, 2, 3] 
  },
  { 
    id: 22, 
    type: "group_tf", 
    question: "Những ví dụ nào dưới đây là các ý kiến? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Có 24 giờ trong một ngày", isTrue: false }, 
      { text: "Nhảy dù rất nguy hiểm", isTrue: true }, 
      { text: "Thật là một ngày tuyệt vời", isTrue: true }
    ] 
  },
  { 
    id: 23, 
    type: "single", 
    question: "Tùy chọn nào sau đây là một thành phần quan trọng của cộng tác kỹ thuật số (Digital collaboration)?", 
    options: [
      "Biết nhiều hơn bất cứ ai trong nhóm", 
      "Đặt mục tiêu mà tất cả các thành viên trong nhóm đều hiểu", 
      "Có ai đó trong nhóm nói cho mọi người biết phải làm gì?"
    ], 
    answer: 1 
  },
  { 
    id: 24, 
    type: "multiple", 
    question: "Tùy chọn nào dưới đây KHÔNG phải là mục tiêu của sự cộng tác?", 
    options: [
      "Làm việc cùng nhau để đạt được một kết quả chung", 
      "Thuyết phục mọi người đồng ý với ý kiến của bạn", 
      "Chia sẻ ý tưởng và kiến thức", 
      "Giữ kín ý tưởng và kiến thức riêng của mọi người"
    ], 
    answer: [1, 3] 
  },
  { 
    id: 25, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Mật khẩu (Password)", 
      "Dữ liệu Cá nhân (Personal Data)", 
      "Tư thế (Posture)", 
      "Screentime"
    ], 
    right: [ 
      { label: "Thông tin có thể được sử dụng để xác định một người, chẳng hạn như địa chỉ đường phố và số điện thoại", capacity: 1 }, 
      { label: "Một chuỗi ký tự được sử dụng để xác minh danh tính của người dùng trong quá trình xác thực", capacity: 1 }, 
      { label: "Các hoạt động được thực hiện trước màn hình, như TV hoặc máy tính", capacity: 1 }, 
      { label: "Vị trí và cách chúng ta giữ đầu, cổ, lưng và cột sống khi đứng, ngồi hoặc nằm", capacity: 1 } 
    ], 
    correctMap: [1, 0, 3, 2] 
  },
  { 
    id: 26, 
    type: "group_tf", 
    question: "Tùy chọn nào sau đây là phù hợp giúp bảo mật kỹ thuật số? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Không chia sẻ mật khẩu với người khác", isTrue: true }, 
      { text: "Lưu trữ mật khẩu trên máy tính", isTrue: false }, 
      { text: "Sử dụng một mật khẩu khác nhau cho mỗi tài khoản", isTrue: true },
      { text: "Nói cho ai đó biết mật khẩu của bạn để họ cũng có thể sử dụng chúng", isTrue: false }
    ] 
  },
  { 
    id: 27, 
    type: "multiple", 
    question: "Điều nào sau đây có thể làm hỏng máy tính xách tay?", 
    options: [
      "Sử dụng túi đựng máy tính xách tay có đệm với dây đeo để giữ cố định máy tính xách tay", 
      "Di chuyển máy tính xách tay bằng cách xách màn hình", 
      "Để máy tính xách tay trong xe quá nóng hoặc quá lạnh"
    ], 
    answer: [1, 2] 
  },
  { 
    id: 28, 
    type: "single", 
    question: "Tùy chọn nào sau đây là phù hợp để trở thành một người bạn trực tuyến?", 
    options: [
      "Ai đó gửi tin nhắn trong ứng dụng yêu cầu bạn chia sẻ thông tin cá nhân về bản thân", 
      "Một người nổi tiếng trên internet, như vlogger hoặc doanh nhân", 
      "Một người bạn cùng lớp mà bạn đi học cùng với người bạn đó và chơi trò chơi trực tuyến vào cuối tuần"
    ], 
    answer: 2 
  },
  { 
    id: 29, 
    type: "single", 
    question: "Tùy chọn nào sau đây là ví dụ về thiết bị đầu vào được tích hợp sẵn trên máy tính?", 
    options: [
      "Chuột (Mouse)", 
      "Màn hình cảm ứng (Touchscreen)", 
      "Tai nghe (Headphones)"
    ], 
    answer: 1 
  },
  { 
    id: 30, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Máy tính xách tay (Laptop Computer)", 
      "Máy tính tất cả trong một (All-in-One-Computer)", 
      "Điện thoại thông minh (Smartphone)", 
      "Máy tính để bàn (Desktop Computer)",
      "Máy tính bảng (Tablet)"
    ], 
    right: [ 
      { label: "Máy tính cá nhân đặt trên hoặc gần bàn làm việc và được sử dụng tại một vị trí duy nhất do yêu cầu về kích thước và nguồn điện", capacity: 1 }, 
      { label: "Một máy tính với các thành phần máy tính để bàn trong một đơn vị riêng lẻ kèm theo (thay vì một tháp máy tính riêng biệt với màn hình hiển thị)", capacity: 1 }, 
      { label: "Điện thoại thông minh thường có màn hình cảm ứng, khả năng kết nối internet và hệ điều hành", capacity: 1 }, 
      { label: "Một thiết bị di động có kích thước trung gian giữa máy tính xách tay và điện thoại di động, thường có màn hình cảm ứng và khả năng kết nối internet (Nó có thể có hoặc không có quyền truy cập vào mạng di động)", capacity: 1 },
      { label: "Một máy tính di động được sử dụng ở nhiều địa điểm. Nguồn điện từ Pin hoặc nguồn điện AC", capacity: 1 }
    ], 
    correctMap: [4, 1, 2, 0, 3] 
  },
]
};