window.QUIZ_LESSON_DATA = {
  id: "lv1_gm1",
  level: 1,
  code: "GM1",
  title: {
    training: "LV1-GM1-TRAINING",
    testing: "LV1-GM1-TESTING"
  },
  fileName: {
    training: "GM1_TR_LV1",
    testing: "GM1_Test_LV1"
  },
  totalTime: 50 * 60,
  questions: [
  { 
    id: 1, 
    type: "match", 
    question: "Kéo từng thuật ngữ vào định nghĩa phù hợp. Để trả lời, hãy chuyển từng thuật ngữ từ danh sách bên trái sang định nghĩa của nó ở bên phải.", 
    left: [
      "Thư mục (Folders)", 
      "Tập tin (Files)", 
      "Mã QR (QR Code)"
    ], 
    right: [ 
      { label: "Vị trí ảo để lưu trữ và sắp xếp các ứng dụng, tài liệu, dữ liệu", capacity: 1 }, 
      { label: "Mã có thể đọc được bằng máy. Mã này bao gồm các ô vuông đen và trắng thường dùng để lưu trữ các URL hoặc các thông tin khác", capacity: 1 }, 
      { label: "Tài nguyên để lưu trữ thông tin có sẵn cho một chương trình máy tính", capacity: 1 } 
    ], 
    correctMap: [0, 2, 1] 
  },
  { 
    id: 2, 
    type: "group_tf", 
    question: "Đối với mỗi phát biểu sau, hãy chọn <span class='highlight'>Có (Yes)</span> nếu phát biểu đó đúng và <span class='highlight'>Không (No)</span> nếu phát biểu đó sai.", 
    labels: ["Có", "Không"], 
    items: [ 
      { text: "Máy tính để bàn có thể di chuyển được", isTrue: false }, 
      { text: "Điện thoại thông minh, máy tính bảng và máy tính xách tay có thể di chuyển được", isTrue: true }, 
      { text: "Tai nghe (Headsets, headphones), loa đều là thiết bị ngoại vi cho âm thanh (Sound/Audio)", isTrue: true }
    ] 
  },
  { 
    id: 3, 
    type: "multiple", 
    question: "Điện thoại thông minh có thể kết nối với internet bằng những cách nào?", 
    options: [
      "Wi-Fi", 
      "USB", 
      "Ethernet", 
      "Gói dữ liệu từ nhà cung cấp dịch vụ di động"
    ], 
    answer: [0, 3] 
  },
  { 
    id: 4, 
    type: "multiple", 
    question: "Điều nào sau đây là một phần của dấu chân kỹ thuật số (Digital footprint) của bạn?", 
    options: [
      "Họ và tên của bạn", 
      "Ảnh bạn đã đăng lên mạng xã hội", 
      "Nhận xét của bạn về bài đăng trên mạng xã hội của một người bạn", 
      "Email bạn đã gửi"
    ], 
    answer: [1, 2, 3] 
  },
  { 
    id: 5, 
    type: "single", 
    question: "Một công dân kỹ thuật số tích cực có thể làm gì?", 
    options: [
      "Viết bình luận trực tuyến tiêu cực", 
      "Chia sẻ tên, địa chỉ của mọi người hoặc dữ liệu cá nhân khác", 
      "Báo cáo bắt nạt trực tuyến (Cyberbullying)"
    ], 
    answer: 2 
  },
  { 
    id: 6, 
    type: "match", 
    question: "Ghép mỗi thuật ngữ với định nghĩa đúng.", 
    left: [
      "Trang web (Website)", 
      "Trình duyệt web (Web Browser)", 
      "Công cụ tìm kiếm (Search Engine)"
    ], 
    right: [ 
      { label: "Tập hợp các trang web có thể truy cập công khai và chia sẻ một tên miền duy nhất", capacity: 1 }, 
      { label: "Một chương trình phần mềm được sử dụng để điều hướng trên World Wide Web", capacity: 1 }, 
      { label: "Một chương trình hoặc phần mềm được sử dụng để tìm kiếm thông tin, thường là trên World Wide Web", capacity: 1 } 
    ], 
    correctMap: [0, 1, 2] 
  },
  { 
    id: 7, 
    type: "group_tf", 
    question: "Những thành phần nào sau đây thuộc giao diện của trình duyệt web? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng, chọn <span class='highlight'>No</span> nếu đáp án đó sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Thẻ (Tab)", isTrue: true }, 
      { text: "Cửa sổ (Window)", isTrue: true }, 
      { text: "Thanh địa chỉ (Address Bar)", isTrue: true },
      { text: "Công cụ tìm kiếm (Search Engine)", isTrue: false },
      { text: "Tác giả trang Web (Site Author)", isTrue: false },
      { text: "Các ứng dụng (Applications)", isTrue: false }
    ] 
  },
  { 
    id: 8, 
    type: "single", 
    question: "URL là gì?", 
    options: [
      "Một trang web hoặc email giả được thiết kế trông có vẻ đáng tin cậy", 
      "Tập hợp các trang web được liên kết với nhau sử dụng chung một tên miền, mà mọi người có thể truy cập được", 
      "Một hình thức nhắn tin giữa người này với người khác qua internet"
    ], 
    answer: 1
  },
  { 
    id: 9, 
    type: "single", 
    question: "Cách nhanh nhất để lưu một trang web mà sau này bạn có thể dễ dàng quay lại trang web đó?", 
    options: [
      "Viết URL vào một cuốn sổ", 
      "Tạo dấu trang (Bookmark)", 
      "Chụp ảnh màn hình của trang web"
    ], 
    answer: 1 
  },
  { 
    id: 10, 
    type: "single", 
    question: "Tùy chọn nào sau đây là ví dụ về một trang web (Web page)?", 
    options: [
      "Trang chủ trên trang web của trường", 
      "Một email giữa các học sinh ở các trường khác nhau", 
      "Một ứng dụng được tải xuống trên điện thoại thông minh"
    ], 
    answer: 0 
  },
  { 
    id: 11, 
    type: "group_tf", 
    question: "Những thao tác nào sau đây, bạn có thể thực hiện với tài liệu văn bản (Text document)? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Tăng kích thước phông chữ (Font size)", isTrue: true }, 
      { text: "Làm nổi bật (Highlight) văn bản", isTrue: true }, 
      { text: "Thay đổi mật khẩu (Password) email của bạn", isTrue: false }
    ] 
  },
  { 
    id: 12, 
    type: "single", 
    question: "Trong tình huống nào sau đây là phù hợp nhất để sử dụng bài trình chiếu kỹ thuật số (Digital presentation)?", 
    options: [
      "Viết một bài luận cho trường học", 
      "Phát biểu trước khán giả", 
      "Gửi tin nhắn văn bản cho một nhóm người"
    ], 
    answer: 1 
  },
  { 
    id: 13, 
    type: "single", 
    question: "Bạn nên nhấn phím đặc biệt nào trên bàn phím tiêu chuẩn để bắt đầu một đoạn mới trong tài liệu văn bản?", 
    options: [
      "Tab", 
      "Backspace/Delete", 
      "Esc",
      "Enter/Return",
      "Caps Lock"
    ], 
    answer: 3 
  },
  { 
    id: 14, 
    type: "single", 
    question: "Lời chào nào sau đây sẽ thích hợp nhất khi học sinh gửi email cho giáo viên/giảng viên?", 
    options: [
      "Khi nào nhiệm vụ đến hạn?", 
      "Chào! Thế nào rồi? (Hey! How's it going?)", 
      "Thưa giáo sư, (Dear Professor)"
    ], 
    answer: 2 
  },
  { 
    id: 15, 
    type: "match", 
    question: "Nối mỗi từ với định nghĩa thích hợp.", 
    left: [
      "Trò chuyện video (Video chat)", 
      "Thư điện tử (Email)", 
      "Tin nhắn trong ứng dụng (In-app messaging)"
    ], 
    right: [ 
      { label: "Một tin nhắn điện tử được gửi qua internet có thể chứa văn bản, tập tin, hình ảnh và tập tin đính kèm", capacity: 1 }, 
      { label: "Tin nhắn được gửi đến mọi người khi họ đang trực tiếp hoạt động trong một ứng dụng", capacity: 1 }, 
      { label: "Giao tiếp trực diện, trực quan với những người dùng intenet khác bằng webcam", capacity: 1 } 
    ], 
    correctMap: [2, 0, 1] 
  },
  { 
    id: 16, 
    type: "match", 
    question: "Ghép từng phương pháp giao tiếp kỹ thuật số với tình huống thích hợp nhất.", 
    left: [
      "Thông báo cho bạn bè rằng bạn đang đến muộn", 
      "Liên hệ với bộ phận hỗ trợ trực tuyến cho một sản phẩm", 
      "Gửi lịch đã sửa đổi cho tất cả mọi người trong đội điền kinh"
    ], 
    right: [ 
      { label: "Thư điện tử (Email)", capacity: 1 }, 
      { label: "Tin nhắn văn bản (Text message SMS)", capacity: 1 }, 
      { label: "Tin nhắn trong ứng dụng (In-app message)", capacity: 1 } 
    ], 
    correctMap: [1, 2, 0] 
  },
  { 
    id: 17, 
    type: "group_tf", 
    question: "Tùy chọn nào sau đây là những thành phần cơ bản của thư điện tử? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Chủ đề (Subject)", isTrue: true }, 
      { text: "Nội dung thư (Message Body)", isTrue: true }, 
      { text: "Chữ ký (Signature)", isTrue: true },
      { text: "Mật khẩu (Passwords)", isTrue: false },
      { text: "Mã QR (QR Codes)", isTrue: false }
    ] 
  },
  { 
    id: 18, 
    type: "group_tf", 
    question: "Đâu là những ví dụ về sự thật (Facts)? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Có 24 giờ trong một ngày", isTrue: true }, 
      { text: "Nhảy dù rất nguy hiểm", isTrue: false }, 
      { text: "Thật là một ngày tuyệt vời", isTrue: false }
    ] 
  },
  { 
    id: 19, 
    type: "single", 
    question: "Cộng tác (Collaboration) là gì?", 
    options: [
      "Làm việc trên máy tính hàng tuần", 
      "Cạnh tranh cho điểm tốt nhất trong lớp", 
      "Khi mọi người làm việc với nhau để hoàn thành một nhiệm vụ"
    ], 
    answer: 2 
  },
  { 
    id: 20, 
    type: "multiple", 
    question: "Mục tiêu của sự cộng tác (Collaboration) là gì? Hãy chọn đáp án đúng.", 
    options: [
      "Giữ kín ý tưởng và kiến thức của bạn", 
      "Thuyết phục mọi người đồng ý với ý kiến của bạn", 
      "Làm việc cùng nhau để đạt được một kết quả chung",
      "Chia sẻ ý tưởng và kiến thức"
    ], 
    answer: [2, 3] 
  },
  { 
    id: 21, 
    type: "single", 
    question: "Cân bằng phương tiện truyền thông (Media balance) là gì?", 
    options: [
      "Bản trình chiếu sử dụng kết hợp hình ảnh, văn bản và âm thanh", 
      "Sử dụng phương tiện để cảm thấy khỏe mạnh và cân bằng với các hoạt động sống khác", 
      "Dành tất cả thời gian rảnh trên điện thoại thông minh của bạn"
    ], 
    answer: 1 
  },
  { 
    id: 22, 
    type: "single", 
    question: "Mật khẩu an toàn là gì?", 
    options: [
      "Mật khẩu mà một người bạn đã cung cấp cho bạn", 
      "Mật khẩu bao gồm tất cả các số và chữ cái", 
      "Mật khẩu khó đoán bởi con người hoặc máy tính"
    ], 
    answer: 2 
  },
  { 
    id: 23, 
    type: "multiple", 
    question: "Những yếu tố nào sau đây làm cho thiết bị có thể bị hỏng?", 
    options: [
      "Mưa (Rain)", 
      "Ngón tay (Fingers)", 
      "Thực phẩm (Food)"
    ], 
    answer: [0, 1, 2] 
  },
  { 
    id: 24, 
    type: "group_tf", 
    question: "Tùy chọn nào sau đây là phù hợp với công thái học? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai).", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Giữ chân trên sàn", isTrue: true }, 
      { text: "Cúi người về phía trước để xem màn hình", isTrue: false }, 
      { text: "Bắt chéo chân dưới bàn làm việc", isTrue: false },
      { text: "Thư giãn vai của bạn", isTrue: true }
    ] 
  },
  { 
    id: 25, 
    type: "single", 
    question: "Bắt nạt trực tuyến (Cyberbullying) là gì?", 
    options: [
      "Sử dụng công nghệ để quấy rối, đe dọa hoặc khiến người khác xấu hổ", 
      "Cung cấp thông tin cá nhân của bạn cho một người lạ trực tuyến", 
      "Gửi tin nhắn cho những người bạn vừa gặp"
    ], 
    answer: 0 
  },
  { 
    id: 26, 
    type: "multiple", 
    question: "Thông tin nào KHÔNG nên được chia sẻ trực tuyến?", 
    options: [
      "Ngày sinh (Birthdate)", 
      "Tuổi (Age)", 
      "Địa chỉ nhà (Home address)"
    ], 
    answer: [0, 1, 2] 
  },
  { 
    id: 27, 
    type: "group_tf", 
    question: "Một số cách để thoát khỏi ứng dụng trên máy tính để bàn đã được cài đặt là gì? (Chọn <span class='highlight'>Yes</span> nếu đáp án đúng và <span class='highlight'>No</span> nếu đáp án sai)", 
    labels: ["Yes", "No"], 
    items: [ 
      { text: "Nhấp vào nút có dấu \"X\" ở góc phải trên cùng của cửa sổ", isTrue: true }, 
      { text: "Rút phích cắm màn hình", isTrue: false }, 
      { text: "Nhấp chuột phải vào biểu tượng của chương trình trên thanh tác vụ (Taskbar) và chọn Close, Exit hoặc Disable", isTrue: true }
    ] 
  },
  { 
    id: 28, 
    type: "single", 
    question: "Cách nào sau đây là an toàn nhất để sạc thiết bị di động?", 
    options: [
      "Đặt thiết bị di động ngoài trời và sạc nó dưới ánh nắng trực tiếp", 
      "Đặt ở nơi an toàn gần ổ cắm và cắm cáp sạc đi kèm với thiết bị", 
      "Đặt thiết bị trên sàn và cắm cáp sạc của một thiết bị khác"
    ], 
    answer: 1 
  },
  { 
    id: 29, 
    type: "single", 
    question: "Những người nào sau đây là an toàn nhất để kết bạn trực tuyến?", 
    options: [
      "Ai đó gửi email cho bạn nói rằng bạn đã giành được giải thưởng và cần gửi lại thông tin cá nhân", 
      "Một người mà bạn đi học với người đó và chơi trò chơi trực tuyến vào cuối tuần", 
      "Một người lạ gửi tin nhắn trực tiếp trên mạng xã hội yêu cầu số điện thoại của bạn"
    ], 
    answer: 1 
  },
  { 
    id: 30, 
    type: "single", 
    question: "Bạn gửi ảnh của mình và gia đình cho một người bạn cùng lớp. Bạn đó đăng những hình ảnh này lên mạng xã hội. Bạn có thể làm gì để xóa những hình ảnh đó vĩnh viễn khỏi internet?", 
    options: [
      "Gửi yêu cầu hỗ trợ đến dịch vụ khách hàng của ứng dụng truyền thông xã hội", 
      "Bạn không thể xóa ảnh hoàn toàn khỏi internet, vì internet là mạng công cộng và trực tuyến là mãi mãi", 
      "Truy cập trái phép vào máy tính của bạn cùng lớp và cố gắng xóa những bức ảnh đó",
      "Bảo bạn cùng lớp của bạn gỡ ảnh xuống nếu không bạn sẽ không còn là bạn của họ nữa"
    ], 
    answer: 1 
  }

]
};