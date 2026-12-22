window.QUIZ_LESSON_DATA = {
  id: "lv2_ot4",
  level: 2,
  code: "OT4",
  title: {
    training: "LV2 TRAINING 04",
    testing: "LV2 TESTING 04"
  },
  fileName: {
    training: "OT4_TR_LV2",
    testing: "OT4_Test_LV2"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào là cách giao tiếp thích hợp trên môi trường kỹ thuật số?",
      options: [
        "Chia sẻ địa chỉ của em trên mạng xã hội",
        "Dùng toàn chữ IN HOA để trả lời tin nhắn",
        "Dùng lời lẽ quan tâm, hòa nhã trên ứng dụng nhắn tin",
        "Trả lời email của giáo viên và gọi giáo viên bằng tên trêu chọc theo kiểu ác ý"
      ],
      answer: 2
    },
    {
      id: 2,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về ứng xử thích hợp khi tham gia trực tuyến, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Rất dễ nhận ra và hiểu được cảm xúc qua tin nhắn kỹ thuật số", isTrue: false },
        { text: "Viết toàn chữ IN HOA khi nhắn tin chỉ ra rằng người đó có cách giao tiếp đúng đắn và thái độ hào hứng", isTrue: false },
        { text: "Nhắn tin ngắn gọn và rõ ràng giúp người nhận hiểu được ý định của em", isTrue: true }
      ]
    },
    {
      id: 3,
      type: "group_tf",
      question: "Em là thành viên của một diễn đàn trực tuyến chuyên thảo luận về môn bóng chày. Có một người đăng lên bình luận sau: “Tôi hiện sống ở New Jersey, nhưng từng sống ở Florida được hơn 40 năm. Florida Pythons sẽ luôn là đội tôi yêu!”. Em quyết định trả lời bình luận này.<br>Ở mỗi câu trả lời, hãy chọn Thích hợp hoặc chọn Không thích hợp.",
      labels: ["Thích hợp", "Không thích hợp"],
      items: [
        { text: "Có phải chú đã quá già để còn mê bóng chày không nhỉ? Bóng chày là môn cho người trẻ mà, thật đấy", isTrue: false },
        { text: "Cháu có thể hiểu được sao chú lại thích đội Pythons. Nếu sống ở Florida, chắc cháu cũng sẽ rất yêu mến họ!", isTrue: true },
        { text: "Pythons là một đội kém cỏi, ông chú thích họ nên cũng cùng một giuộc, thế nhé!", isTrue: false }
      ]
    },
    {
      id: 4,
      type: "group_tf",
      question: "Em hãy hoàn thành các câu dưới đây bằng cách chọn Tích cực hoặc Tiêu cực cho mỗi phát biểu.",
      labels: ["Tích cực", "Tiêu cực"],
      items: [
        { text: "Đối xử với người khác theo cách em muốn được đối xử là một ví dụ về cách giao tiếp", isTrue: true },
        { text: "Tôn trọng quyền riêng tư của người khác là một ví dụ về cách giao tiếp", isTrue: true },
        { text: "Dùng lời lẽ thô lỗ hoặc không thích hợp là một ví dụ về cách giao tiếp", isTrue: false }
      ]
    },
    {
      id: 5,
      type: "single",
      question: "Em hãy cho biết, tập tin đính kèm email là gì?",
      options: [
        "Một đường liên kết trong email",
        "Một biểu tượng trong email",
        "Một cách để định dạng email",
        "Một tập tin được gửi kèm trong email"
      ],
      answer: 3
    },
    {
      id: 6,
      type: "match",
      question: "Em hãy ghép nối từng loại giao tiếp ở bên trái với ví dụ phù hợp ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Trò chuyện bằng video",
        "Tin nhắn văn bản",
        "Email",
        "Nhắn tin trong ứng dụng"
      ],
      right: [
        { label: "Giao tiếp trực diện với những người dùng Internet khác thông qua việc sử dụng Webcam", capacity: 1 },
        { label: "Dùng điện thoại di động để cho ai đó biết là bạn sẽ đến muộn so với giờ đã hẹn", capacity: 1 },
        { label: "Gửi bài tập đã hoàn thành với nhiều tài liệu đính kèm cho giáo viên", capacity: 1 },
        { label: "Trò chuyện (Chat) với bạn bè khi đang chơi điện tử", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 7,
      type: "single",
      question: "Em sắp đi một chuyến tham quan ngoại khóa và giáo viên của em cần gửi giấy xin phép cho cả lớp. Theo em, giáo viên nên sử dụng phương thức giao tiếp nào?",
      options: [
        "Đăng lên mạng xã hội",
        "Gọi điện thoại",
        "Gọi video",
        "Email"
      ],
      answer: 3
    },
    {
      id: 8,
      type: "multiple",
      question: "Em hãy cho biết, hành vi nào sau đây là ví dụ về nghi thức trực tuyến kém? (Chọn 2)",
      options: [
        "Quảng bá sản phẩm mà em bán trong một nhóm Facebook không liên quan",
        "Đăng video chú mèo của em đang đuổi theo một chú cún trên YouTube",
        "Tạo một hồ sơ chuyên nghiệp trên LinkedIn và một hồ sơ xã hội trên Facebook",
        "Gửi email với toàn bộ nội dung được viết bằng chữ IN HOA. Tạo nhiều tài khoản email"
      ],
      answers: [0, 3]
    },
    {
      id: 9,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về nghi thức trực tuyến phù hợp? (Chọn 2)",
      options: [
        "Đăng bình luận châm biếm để người khác biết em hài hước",
        "Sử dụng dấu câu và định dạng thích hợp",
        "Chỉ đăng biểu tượng cảm xúc thay vì lời nói",
        "Tôn trọng người khác",
        "Nếu em không đồng ý với bài đăng của ai đó, hãy trả lời rằng: Họ thật ngu ngốc và không nên tham gia thảo luận"
      ],
      answers: [1, 3]
    },
    {
      id: 10,
      type: "single",
      question: "Em kiểm tra tài khoản mạng xã hội của mình và thấy một vài bình luận gây tổn thương, mang tính đe dọa. Em hãy cho biết, em nên làm gì trong tình huống này?",
      options: [
        "Đáp trả lại các bình luận ác ý đó",
        "Nhờ ai đó giúp đỡ",
        "Xóa bình luận đó để không ai nhìn thấy",
        "Bỏ qua và tin mọi việc sẽ trôi qua"
      ],
      answer: 1
    },
    {
      id: 11,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về nghi thức thích hợp trong một email?",
      options: [
        "Hãy lịch sự và dành thời gian để viết đúng chính tả",
        "Viết các câu một cách rời rạc",
        "Viết toàn bộ nội dung email trong dòng chủ đề",
        "Chỉ gửi một dòng văn bản trong mỗi email"
      ],
      answer: 0
    },
    {
      id: 12,
      type: "single",
      question: "Em hãy cho biết, tại sao phải cẩn thận với những gì được đăng trên Internet?",
      options: [
        "Tất cả những gì được đăng trên Internet đều được mọi người tha thứ",
        "Khi đăng một điều gì đó trên Internet, thì sẽ không thể xóa hoàn toàn khỏi Internet",
        "Không cần phải cẩn thận với những gì được đăng trên Internet",
        "Tất cả người dùng trên Internet thực hành nghi thức phù hợp"
      ],
      answer: 1
    },
    {
      id: 13,
      type: "match",
      question: "Em hãy ghép nối phương thức giao tiếp ở bên trái sang tình huống sử dụng tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Email",
        "Hội thảo truyền hình",
        "Tin nhắn"
      ],
      right: [
        { label: "Dùng cho những tin nhắn có nội dung dài và không cần phản hồi ngay", capacity: 1 },
        { label: "Dùng để giao tiếp và tương tác qua lại tức thì", capacity: 1 },
        { label: "Dùng cho những tin nhắn ngắn, không trang trọng và cần phản hồi nhanh ngay cả khi người đó đang ở nhà", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 14,
      type: "match",
      question: "Em hãy ghép nối các hướng dẫn thực hành phép xã giao trực tuyến ở bên trái với từng ví dụ tương ứng ở bên phải.",
      leftTitle: "Hướng dẫn",
      rightTitle: "Ví dụ tương ứng",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Không trao đổi thông tin về người khác mà chưa hỏi ý kiến của họ",
        "Gửi tin nhắn vào thời gian thích hợp",
        "Tôn trọng quyền riêng tư của người khác",
        "Tránh ghi toàn chữ IN HOA"
      ],
      right: [
        { label: "Hai người bạn trò chuyện về một bạn cùng lớp trong phần nhắn tin trực tiếp", capacity: 1 },
        { label: "Gửi tin nhắn trực tiếp cho giáo viên vào nửa đêm ngày cuối tuần", capacity: 1 },
        { label: "Một bạn cùng lớp đăng ảnh về em mà chưa hỏi ý kiến", capacity: 1 },
        { label: "KÍNH GỬI THẦY/CÔ", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 15,
      type: "single",
      question: "Trong các tùy chọn sau, tùy chọn nào là quy tắc ứng xử kỹ thuật số (Digital Etiquette)?",
      options: [
        "Duy trì tích cực trong tin nhắn và bài đăng của em",
        "Dùng các nguồn giả trên mạng",
        "Đăng các thông điệp có tính phỉ báng trên mạng",
        "Đưa sự hài hước và châm biếm vào tin nhắn"
      ],
      answer: 0
    },
    {
      id: 16,
      type: "single",
      question: "Tùy chọn nào là nghi thức trực tuyến Không phù hợp?",
      options: [
        "Chỉ nói trực tuyến những gì em sẽ nói trực tiếp",
        "Hãy đối xử với người khác theo cách em muốn được đối xử",
        "Giải quyết vấn đề mâu thuẩn trên trực tuyến ngoài thực tế (theo hướng tích cực)",
        "Giao tiếp về những người khác mà không có sự cho phép của họ"
      ],
      answer: 3
    },
    {
      id: 17,
      type: "multiple",
      question: "Trong các tùy chọn sau, tùy chọn nào là yếu tố cốt yếu để cộng tác thành công? (Chọn 3)",
      options: [
        "Lắng nghe và tham gia đóng góp",
        "Cả nhóm đã từng làm việc với nhau trước đây",
        "Mục tiêu và kỳ vọng rõ ràng",
        "Cả nhóm đều là bạn bè của nhau",
        "Mọi người có chung niềm tin",
        "Tập trung hoàn thành nhiệm vụ"
      ],
      answers: [0, 2, 5]
    },
    {
      id: 18,
      type: "single",
      question: "Em hãy cho biết, cộng tác là gì?",
      options: [
        "Làm việc độc lập",
        "Nhanh chóng làm xong bài tập được giao",
        "Đạt được điểm số cao nhất",
        "Chia sẻ ý tưởng với người khác"
      ],
      answer: 3
    },
    {
      id: 19,
      type: "single",
      question: "Em hãy cho biết, bình duyệt (Peer Review) là gì?",
      options: [
        "Kiểm tra công việc/sản phẩm mà một bạn học khác đã hoàn thành khi cộng tác chung",
        "Đánh giá vai trò của bạn học trong nhóm ở mỗi giai đoạn làm bài tập",
        "Cho điểm các bạn học khác vào cuối dự án cộng tác, dựa trên mức độ công việc mà họ đã hoàn thành",
        "Đảm bảo mỗi người trong nhóm đều đảm nhận trách nhiệm như nhau khi cộng tác trên mạng"
      ],
      answer: 0
    },
    {
      id: 20,
      type: "single",
      question: "Trong các tùy chọn sau, tùy chọn nào là ví dụ về việc bình duyệt (Peer Review)?",
      options: [
        "Đưa ra ý kiến của em về công việc/sản phẩm của từng người khác",
        "Nhận phản hồi từ bạn học trước khi xuất bản bài luận",
        "Nhờ cha mẹ hoặc giáo viên đưa ra lời khuyên về bài viết của em",
        "Nộp bài luận mà không hề sửa hoặc điều chỉnh"
      ],
      answer: 1
    },
    {
      id: 21,
      type: "single",
      question: "Học sinh viết bài luận trên lớp rồi chia sẻ với nhau trên mạng để sửa và gửi bình luận. Quy trình này được gọi là gì?",
      options: [
        "Bình duyệt (Peer Review)",
        "Công dân kỹ thuật số",
        "Giao tiếp tiêu cực",
        "Dữ liệu cá nhân"
      ],
      answer: 0
    },
    {
      id: 22,
      type: "single",
      question: "Kích cỡ tập tin của tài liệu em đang làm việc quá lớn. Em hãy cho biết, tùy chọn nào sau đây là cách em có thể giảm kích thước của tập tin?",
      options: [
        "Lưu tài liệu dưới dạng tài liệu hỗ trợ Macro",
        "Ẩn tất cả các đánh dấu (Markup) trên tài liệu",
        "Hạn chế chỉnh sửa (Restrict Editing) trên tài liệu",
        "Nén ảnh (Compress the Pictures) trong tài liệu"
      ],
      answer: 3
    },
    {
      id: 23,
      type: "multiple",
      question: "Em hãy cho biết, hai yếu tố để cộng tác thành công là gì? (Chọn 2)",
      options: [
        "Giao tiếp rõ ràng",
        "Chỉnh sửa câu chữ",
        "Lắng nghe",
        "Điều chỉnh cấu trúc bài"
      ],
      answers: [0, 2]
    },
    {
      id: 24,
      type: "single",
      question: "Trong các tùy chọn sau, tùy chọn nào là yếu tố cốt yếu để cộng tác trực tuyến thành công?",
      options: [
        "Mọi người đều có khả năng làm việc độc lập và ngoài thực tế (Offline)",
        "Mọi người đều đóng góp vai trò và trách nhiệm trong nhóm",
        "Mọi người phải cùng tuổi và luôn đồng thuận về chiến lược tối ưu",
        "Mọi người có nguồn gốc xuất xứ giống nhau và sống trong cùng khu vực"
      ],
      answer: 1
    },
    {
      id: 25,
      type: "single",
      question: "Em hãy cho biết, phản hồi (Feedback) là gì?",
      options: [
        "Chia sẻ bớt khối lượng công việc",
        "Cùng nhau làm bài tập theo nhóm",
        "Đưa ra các đề xuất để cải thiện kết quả",
        "Cạnh tranh thành tích cao nhất"
      ],
      answer: 2
    },
    {
      id: 26,
      type: "single",
      question: "Em đang làm việc trên một tập tin dự án với nhiều người. Em hãy cho biết, tính năng nào sau đây cho phép em chọn mức độ mỗi người có thể tương tác với tập tin?",
      options: [
        "Quyền chia sẻ (Sharing Permissions)",
        "Xuất tài liệu (Export)",
        "Bảo vệ tài liệu (Protect Document)",
        "Nhập tài liệu (Import)"
      ],
      answer: 0
    },
    {
      id: 27,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào là lợi ích của việc lưu trữ tập tin trên đám mây trực tuyến? (Chọn 2)",
      options: [
        "Mọi người được chia sẻ tài liệu và đều có thể xem các thay đổi đã lưu",
        "Dữ liệu chỉ có thể được truy cập thông qua kết nối có dây",
        "Lưu trữ đám mây là một dịch vụ miễn phí",
        "Các tập tin có thể được truy cập bất cứ nơi nào bằng thiết bị có kết nối với Internet"
      ],
      answers: [0, 3]
    },
    {
      id: 28,
      type: "single",
      question: "Em hãy cho biết, mục đích của việc chỉnh sửa là gì?",
      options: [
        "Khắc phục lỗi và làm cho bài tập hoàn chỉnh hơn",
        "Phối hợp với nhau để hướng đến một mục tiêu",
        "Nhận được điểm số tuyệt đối",
        "Chia sẻ ý tưởng của em"
      ],
      answer: 0
    },
    {
      id: 29,
      type: "match",
      question: "Em hãy hoàn thành các câu dưới đây bằng cách ghép từng từ/cụm từ đúng ở bên trái vào câu tương ứng ở bên phải.",
      leftTitle: "Từ / Cụm từ",
      rightTitle: "Câu cần điền",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "nội dung điền vào biểu mẫu",
        "thông tin xác thực",
        "cookies"
      ],
      right: [
        { label: "Địa chỉ em nhập vào khi mua hàng trên mạng là ví dụ về ________", capacity: 1 },
        { label: "Tên tài khoản và mật khẩu dùng để đăng nhập tài khoản email là ví dụ về ________", capacity: 1 },
        { label: "Thông tin liên kết với hoạt động của em trên trực tuyến và được một máy chủ web thu thập là ví dụ về ________", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 30,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về việc xem màn hình lâu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Em có thể bị đau cổ và vai", isTrue: true },
        { text: "Em có thể phát triển bệnh mù màu", isTrue: false },
        { text: "Em có thể bị đau đầu", isTrue: true }
      ]
    },
    {
      id: 31,
      type: "match",
      question: "Em hãy ghép nối từng thiết bị điện tử ở bên trái với khả năng thu hình/tiếng tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Webcam",
        "Loa thông minh",
        "Chuông cửa thông minh"
      ],
      right: [
        { label: "Có thể quay video những người ngồi trước bàn phím và thu âm vùng gần xung quanh", capacity: 1 },
        { label: "Có thể ghi âm những người ở gần xung quanh và thường không quay được video", capacity: 1 },
        { label: "Có thể quay video và thu âm những người ở trước nhà", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 32,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về tính an toàn của các hành vi kỹ thuật số, hãy chọn An toàn hoặc Không an toàn.",
      labels: ["An toàn", "Không an toàn"],
      items: [
        { text: "Tập tin đính kèm mà em nhận được từ người lạ", isTrue: false },
        { text: "Video cổ vũ những hành vi gây hại", isTrue: false },
        { text: "Nội dung hướng dẫn cách vẽ một con rồng", isTrue: true },
        { text: "Trò chơi mang tính giáo dục", isTrue: true }
      ]
    },
    {
      id: 33,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về tính an toàn của nội dung kỹ thuật số, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Liên kết trong email luôn là những liên kết an toàn", isTrue: false },
        { text: "Mã hóa là một loại bảo mật", isTrue: true },
        { text: "Biểu tượng ổ khóa trên thanh địa chỉ của trình duyệt web cho biết đó là một trang web bảo mật", isTrue: true }
      ]
    },
    {
      id: 34,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về việc xem màn hình lâu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Có thể gây tự ti", isTrue: true },
        { text: "Có thể ảnh hưởng các kỹ năng xã hội", isTrue: true },
        { text: "Có thể giúp cải thiện kết quả học tập", isTrue: false }
      ]
    },
    {
      id: 35,
      type: "single",
      question: "Trong các tùy chọn sau, tùy chọn nào là triệu chứng của chấn thương do áp lực lặp đi lặp lại (RSI)?",
      options: [
        "Vấn đề tiêu hóa",
        "Sốt",
        "Căng mỏi mắt",
        "Bàn tay bị tê"
      ],
      answer: 3
    },
    {
      id: 36,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về nội dung kỹ thuật số không an toàn, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Xem video quay hành vi bạo lực là an toàn vì em không đích thân tham gia vào hành vi bạo lực đó", isTrue: false },
        { text: "Nói chuyện với người lạ trong phòng chat là an toàn vì đó là hoạt động trực tuyến, không phải gặp mặt trực tiếp", isTrue: false },
        { text: "Đọc các nội dung thúc đẩy thái độ thù địch có thể làm giảm khả năng chấp nhận sự khác biệt trong em", isTrue: true }
      ]
    }
  ]
};