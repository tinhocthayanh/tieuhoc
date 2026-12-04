window.QUIZ_LESSON_DATA = {
  id: "lv3_ot2",
  level: 3,
  code: "OT2",
  title: {
    training: "LV3 TRAINING 02",
    testing: "LV3 TESTING 02"
  },
  fileName: {
    training: "OT2_TR_LV3",
    testing: "OT2_Test_LV3"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "group_tf",
      question: "Em hãy chọn Có nếu câu phát biểu là ví dụ về công dân số mẫu mực hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Sử dụng tên và ngày sinh của một người bạn làm tên hiển thị công khai của mình", isTrue: false },
        { text: "Đưa địa chỉ nhà của bạn cùng lớp cho một người em gặp trên mạng", isTrue: false },
        { text: "Trích dẫn nguồn của bức ảnh mà em dùng cho áp phích kỹ thuật số của mình", isTrue: true }
      ]
    },
    {
      id: 2,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ về bảo mật từ danh sách ở bên trái sang mô tả tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tấn công giả mạo (Phishing)",
        "Cookies",
        "Virus",
        "Tường lửa (Firewall)"
      ],
      right: [
        { label: "Trang web hoặc email giả mạo dùng để thu thập thông tin cá nhân", capacity: 1 },
        { label: "Các tập tin được lưu trên một máy tính từ các trang web để theo dõi dữ liệu", capacity: 1 },
        { label: "Một chương trình được dùng để đánh cắp thông tin hoặc tổn hại đến máy tính", capacity: 1 },
        { label: "Được sử dụng để lọc những dữ liệu vào hoặc ra khỏi một máy tính, nhằm giới hạn việc truy cập trái phép", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 3,
      type: "single",
      question: "Em hãy chọn hành động đúng dưới đây để hoàn thành câu.<br>_______________cho phép em kiểm soát một số thông tin cá nhân trực tuyến của mình.",
      options: [
        "Cài đặt Quyền riêng tư (Privacy)",
        "Cài đặt Tùy chọn (Preference)",
        "Cài đặt Trợ năng (Accessibility)",
        "Cài đặt Hình thức (Appearance)"
      ],
      answer: 0
    },
    {
      id: 4,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về công dân số, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Ẩn danh là sử dụng họ và tên thật của em trên Internet", isTrue: false },
        { text: "Tấn công xâm nhập (Hacking) là truy cập trái phép vào một thiết bị", isTrue: true },
        { text: "Lừa đảo công nghệ cao (Catfishing) là giả vờ làm một người khác", isTrue: true }
      ]
    },
    {
      id: 5,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu phát biểu đó thể hiện hành động của một công dân kỹ thuật số mẫu mực hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Giả làm một người khác để tăng số lượng người theo dõi trên mạng xã hội", isTrue: false },
        { text: "Đưa ra đánh giá (Review) về một nhà hàng trên trang mạng xã hội", isTrue: true },
        { text: "Tải thông tin điểm thấp của bạn cùng lớp lên trang mạng xã hội của bản thân", isTrue: false }
      ]
    },
    {
      id: 6,
      type: "multiple",
      question: "Em hãy cho biết, hai loại tin tặc nào dù không có mục đích xấu, nhưng cũng không được tự ý quyền xâm nhập vào hệ thống? (Chọn 2)",
      options: [
        "Tin tặc kiêm nhà hoạt động (Hacktivist)",
        "Tin tặc mũ trắng",
        "Tin tặc mũ đen",
        "Tin tặc mũ xám"
      ],
      answers: [0, 3]
    },
    {
      id: 7,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tấn công xâm nhập (Hacking)",
        "Lừa đảo công nghệ cao (Catfishing)",
        "Vi phạm Bản quyền (Piracy)"
      ],
      right: [
        { label: "Truy cập trái phép vào một tài nguyên với ý định gây hại", capacity: 1 },
        { label: "Mạo danh là một người khác với ý định lừa đảo", capacity: 1 },
        { label: "Đánh cắp ứng dụng thương mại và cung cấp cho người khác", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 8,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây giải thích cho tầm quan trọng của cài đặt quyền riêng tư? (Chọn 2)",
      options: [
        "Có thể giúp bảo vệ em khỏi những kẻ săn trẻ em trực tuyến",
        "Giúp em kiểm soát ai có thể xem bài đăng của mình",
        "Giúp em có được nhiều người theo dõi hơn trên mạng xã hội",
        "Có thể cho em sự riêng tư tuyệt đối",
        "Có thể giúp bảo vệ em khỏi những bình luận tiêu cực trên mạng từ bạn bè"
      ],
      answers: [0, 1]
    },
    {
      id: 9,
      type: "single",
      question: "Em hãy hoàn thành câu dưới đây bằng cách chọn câu trả lời đúng dưới đây.<br>_____________ hoạt động để xác định lỗ hổng bảo mật và đưa ra đề xuất để cải thiện.",
      options: [
        "Tin tặc có đạo đức",
        "Tin tặc vô đạo đức"
      ],
      answer: 0
    },
    {
      id: 10,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về quyền riêng tư, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Xác thực đa yếu tố có thể giúp bảo vệ tài khoản trực tuyến của em", isTrue: true },
        { text: "Không thể sử dụng cài đặt quyền riêng tư để giới hạn người có thể xem dữ liệu của em", isTrue: false },
        { text: "Sử dụng cài đặt bảo mật hạn chế để chặn người lạ thấy bài đăng của em", isTrue: true }
      ]
    },
    {
      id: 11,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu là hành động của một công dân kỹ thuật số mẫu mực hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Em sao chép một trò chơi điện tử đã mua và đưa cho bạn của mình", isTrue: false },
        { text: "Em tải ảnh chụp bảng điểm của bạn cùng lớp lên mạng", isTrue: false },
        { text: "Em chia sẻ bài đăng về một bài báo liên quan đến thời tiết", isTrue: true }
      ]
    },
    {
      id: 12,
      type: "single",
      question: "Khi muốn tìm ra nhiều trang web viết về chủ đề khủng long, em nên sử dụng trang web nào để thực hiện một lệnh tìm kiếm?",
      options: [
        "google.com",
        "encyclopedia.com",
        "dinosaurs.com",
        "wikipedia.com"
      ],
      answer: 0
    },
    {
      id: 13,
      type: "single",
      question: "Bạn Orson muốn dùng mạng xã hội nhưng nền tảng này có giới hạn độ tuổi. Những người 12 tuổi trở xuống chưa được phép sử dụng mạng xã hội. Bạn Orson sau 2 tháng nữa mới đủ 13 tuổi. Bạn ấy nên làm gì?",
      options: [
        "Đợi đến lúc đủ 13 tuổi rồi tạo tài khoản",
        "Đăng nhập và dùng tài khoản của bố hoặc mẹ của bạn ấy",
        "Tạo hồ sơ giả làm một người 25 tuổi",
        "Thay đổi ngày sinh trên hệ thống đăng ký để đủ 13 tuổi"
      ],
      answer: 0
    },
    {
      id: 14,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu nguồn đó đáng tin cậy hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Tác giả sử dụng trang web của National Geographic về cá voi xanh", isTrue: true },
        { text: "Không có thông tin trích dẫn nào trong bài viết về cá voi xanh", isTrue: false },
        { text: "Tác giả nghiên cứu nhiều nguồn để đánh giá nơi cá voi xanh di cư đến", isTrue: true }
      ]
    },
    {
      id: 15,
      type: "single",
      question: "Em hãy cho biết, làm thế nào có thể xác định thông tin trên một trang web có chính xác và đáng tin cậy hay không?",
      options: [
        "Chia sẻ thông tin với bạn bè và xem họ nghĩ gì",
        "Tìm kiếm các trích dẫn hoặc tài liệu tham khảo đến các nguồn đáng tin cậy khác",
        "Kiểm tra xem trang web có tên hấp dẫn và thiết kế đầy màu sắc hay không",
        "Mọi thứ trên Internet đều là sự thật và có thể tin được"
      ],
      answer: 1
    },
    {
      id: 16,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Information Management (Quản lý thông tin)",
        "Knowledge (Kiến thức)",
        "Information (Thông tin)",
        "Data (Dữ liệu)"
      ],
      right: [
        { label: "Việc thu thập, quản lý và phân phối thông tin từ một hoặc nhiều nguồn", capacity: 1 },
        { label: "Sự hiểu biết và hiểu biết sâu sắc thu thập được từ việc áp dụng ý nghĩa vào thông tin", capacity: 1 },
        { label: "Kết quả của việc xử lý và tổ chức dữ liệu để làm cho dữ liệu có ý nghĩa và hữu ích", capacity: 1 },
        { label: "Các sự kiện và số liệu thô được thu thập hoặc ghi nhận lại", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 17,
      type: "group_tf",
      question: "Với mỗi phát biểu về việc xác định một nguồn thông tin đáng tin cậy, hãy chọn Có nếu đó là việc làm phù hợp và chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Đọc bình luận từ mạng xã hội", isTrue: false },
        { text: "Thực hiện một khảo sát với những người bạn thân", isTrue: false },
        { text: "Sử dụng một bách khoa toàn thư trực tuyến mà trường của em giới thiệu", isTrue: true }
      ]
    },
    {
      id: 18,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Intellectual Property (Sở hữu trí tuệ)",
        "Proprietary (Độc quyền)",
        "Cookies",
        "Open Source (Nguồn mở)"
      ],
      right: [
        { label: "Những sáng tạo của trí tuệ được pháp luật bảo vệ để trao cho người sáng tạo hoặc chủ sở hữu các quyền độc quyền để kiểm soát và hưởng lợi từ những sáng tạo của họ", capacity: 1 },
        { label: "Công nghệ thuộc sở hữu của một công ty hoặc cá nhân cụ thể", capacity: 1 },
        { label: "Những mẩu dữ liệu nhỏ mà các trang web lưu trữ trên máy tính hoặc thiết bị của em", capacity: 1 },
        { label: "Phần mềm hoặc công nghệ được cung cấp miễn phí cho mọi người sử dụng, sửa đổi và phân phối", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 19,
      type: "single",
      question: "Em hãy cho biết, phương tiện nào được sử dụng để bảo vệ sách, phim, trò chơi điện tử và hình ảnh?",
      options: [
        "Nhãn hiệu (Trademark)",
        "Bằng sáng chế (Patent)",
        "Bản quyền (Copyright)",
        "Mã nguồn mở (Open Source)"
      ],
      answer: 2
    },
    {
      id: 20,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Thông tin",
        "Dữ liệu",
        "Kiến thức"
      ],
      right: [
        { label: "Dữ liệu được chuẩn bị, đã được xử lý, phân tích và lập cấu trúc", capacity: 1 },
        { label: "Dữ liệu thô, chưa được phân tích và sắp xếp", capacity: 1 },
        { label: "Dữ liệu được thu thập về dữ kiện hoặc một người để giúp đưa ra các quyết định đủ thông tin", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 21,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào trả lời cho các câu hỏi vì sao và như thế nào?",
      options: [
        "Thông tin",
        "Kiến thức",
        "Cộng tác",
        "Dữ liệu"
      ],
      answer: 1
    },
    {
      id: 22,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào là mục tiêu chính của Creative Commons?",
      options: [
        "Để phân phối thông tin một cách tự do",
        "Để áp dụng luật bản quyền đến mức độ cao nhất",
        "Để giới hạn việc sáng tác nghệ thuật",
        "Để đảm bảo mọi phần mềm đều được sở hữu độc quyền"
      ],
      answer: 0
    },
    {
      id: 23,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Kiến thức",
        "Thông tin",
        "Dữ liệu"
      ],
      right: [
        { label: "Có nhiều xe màu đỏ đang đậu trong bãi xe", capacity: 1 },
        { label: "Xe màu đỏ", capacity: 1 },
        { label: "Màu đỏ", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 24,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu là nguồn thông tin đáng tin cậy hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Tác giả sử dụng trang web của National Geographic về cá voi xanh", isTrue: true },
        { text: "Không có thông tin trích dẫn nào trong bài viết về cá voi xanh", isTrue: false },
        { text: "Sử dụng một bách khoa toàn thư trực tuyến mà trường của em giới thiệu", isTrue: true }
      ]
    },
    {
      id: 25,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây sẽ cho em biết tác giả của một trang web?",
      options: [
        "Trang hỗ trợ khách hàng",
        "URL",
        "Trang giới thiệu",
        "Số điện thoại ở mục liên hệ với chúng tôi"
      ],
      answer: 2
    },
    {
      id: 26,
      type: "single",
      question: "Mục đích của Creative Commons là gì?",
      options: [
        "Cho phép mọi người tự do sao chép mọi sản phẩm mà không cần ghi công người sáng tạo",
        "Cho phép nhà sáng tạo trao quyền sử dụng sản phẩm của họ cho người khác",
        "Cho phép mọi người chỉnh sửa và bán sản phẩm của người khác",
        "Cho phép nhà sáng tạo từ bỏ mọi quyền đối với sản phẩm của họ"
      ],
      answer: 1
    },
    {
      id: 27,
      type: "group_tf",
      question: "Bạn cần tìm các nguồn thông tin đáng tin cậy và hợp lệ cho một bài viết của mình về tình hình sử dụng công nghệ hiện nay ở trường học. Với mỗi phát biểu về các nguồn thông tin, em hãy chọn Có nếu là nguồn đáng tin cậy, chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Một bài viết được đăng bởi một trường đại học với URL có đuôi là .com", isTrue: false },
        { text: "Trang web được phát hành vào tháng 01 năm 1989", isTrue: false },
        { text: "Có hai nguồn tài nguyên khác đồng ý với trang web này", isTrue: true }
      ]
    },
    {
      id: 28,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Kiến thức",
        "Dữ liệu",
        "Thông tin"
      ],
      right: [
        { label: "Áo khoác màu trắng thường không hấp thụ nhiệt nhiều như các màu sậm hơn", capacity: 1 },
        { label: "Màu trắng", capacity: 1 },
        { label: "Áo khoác có màu trắng", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 29,
      type: "single",
      question: "Em hãy cho biết, mục đích của việc đưa các trích dẫn vào một bài nghiên cứu ở trường là gì?",
      options: [
        "Để thêm trang vào bài tập",
        "Để ghi công cho các tác giả ban đầu và tránh đạo văn",
        "Để thể hiện kiến thức của em về nhiều nguồn",
        "Để làm cho nhiệm vụ của em trông đẹp hơn"
      ],
      answer: 1
    },
    {
      id: 30,
      type: "multiple",
      question: "Em có các trích dẫn sau:<br>Orson, D: 2010. Sách mẫu. (Tái bản lần thứ 2). Companypro.<br>Em hãy cho biết, thông tin nào có trong trích dẫn? (Chọn 3)",
      options: [
        "Số trang (Number of Pages)",
        "Tập tin (File)",
        "URL (Uniform Resource Locator)",
        "Nhà xuất bản (Publisher)",
        "Tiêu đề (Title)",
        "Tác giả (Author)"
      ],
      answers: [3, 4, 5]
    },
    {
      id: 31,
      type: "single",
      question: "Em hãy cho biết, tổ chức nào cung cấp phương thức để người sáng tạo có thể cấp quyền sử dụng miễn phí sản phẩm sáng tạo của họ theo luật bản quyền?",
      options: [
        "Wix",
        "Shutterstock",
        "Creative Commons",
        "Canva"
      ],
      answer: 2
    },
    {
      id: 32,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Copyright (Bản quyền)",
        "Perspective (Quan điểm)",
        "Relevance (Mức độ liên quan)",
        "Credibility (Sự uy tín)"
      ],
      right: [
        { label: "Một hình thức bảo vệ pháp lý mang lại cho người sáng tạo tác phẩm gốc quyền độc quyền kiểm soát cách tác phẩm của họ được sử dụng và phân phối", capacity: 1 },
        { label: "Cách ai đó nhìn hoặc hiểu điều gì đó dựa trên kinh nghiệm, kiến thức và niềm tin của chính họ", capacity: 1 },
        { label: "Mức độ áp dụng hoặc hữu ích của thông tin, kết quả tìm kiếm hoặc nội dung", capacity: 1 },
        { label: "Thông tin có thể tin được hay đáng tin cậy như thế nào", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 33,
      type: "group_tf",
      question: "Em nhận được tin nhắn sau:<br>“Áo khoác đang được giảm giá 40%. Đặt hàng ngay hôm nay để được giao hàng miễn phí. Chúng tôi có đủ mọi kích cỡ.”<br>Với mỗi câu phát biểu trong tin nhắn này, em hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Áo khoác đang được giảm giá 40%", isTrue: false },
        { text: "Đặt hàng ngay hôm nay để được giao hàng miễn phí", isTrue: false },
        { text: "Chúng tôi có đủ mọi kích cỡ", isTrue: false }
      ]
    },
    {
      id: 34,
      type: "group_tf",
      question: "Em đọc được bài đăng sau trên mạng xã hội:<br>“Biến đổi khí hậu chắc chắn là không có thật vì Orson bỏ phiếu chống lại chuyện đó. Mùa hè năm nay mát hơn mùa hè năm ngoái. Hầu hết những người tin vào biến đổi khí hậu là những người đưa ra thuyết âm mưu.”<br>Với mỗi câu phát biểu trong bài đăng trên mạng xã hội này, hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Biến đổi khí hậu chắc chắn là không có thật vì Orson bỏ phiếu chống lại chuyện đó", isTrue: true },
        { text: "Mùa hè năm nay mát hơn mùa hè năm ngoái", isTrue: false },
        { text: "Hầu hết những người tin vào biến đổi khí hậu là những người đưa ra thuyết âm mưu", isTrue: true }
      ]
    },
    {
      id: 35,
      type: "group_tf",
      question: "Em nhận được email sau:<br>“Orson D đang tranh cử cho chức chủ tịch của câu lạc bộ khoa học. Tớ biết bạn ấy ghét khoa học vì bạn ấy chẳng bao giờ tham gia hội chợ khoa học nào cả. Bạn ấy nhận được một điểm B ở bài kiểm tra tuần trước.”<br>Với mỗi câu phát biểu trích từ email này, em hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Orson D đang tranh cử cho chức chủ tịch của câu lạc bộ khoa học", isTrue: false },
        { text: "Tớ biết bạn ấy ghét khoa học vì bạn ấy chẳng bao giờ tham gia hội chợ khoa học nào cả", isTrue: true },
        { text: "Bạn ấy nhận được một điểm B ở bài kiểm tra tuần trước", isTrue: false }
      ]
    },
    {
      id: 36,
      type: "single",
      question: "Ứng dụng nào cho phép hiển thị dữ liệu theo hàng, cột và tạo biểu đồ từ các giá trị?",
      options: [
        "Google Sheets",
        "Adobe Photoshop",
        "Microsoft Teams",
        "Apple TextEdit"
      ],
      answer: 0
    },
    {
      id: 37,
      type: "single",
      question: "Em hãy cho biết, tình huống mà em nên dùng trích dẫn?",
      options: [
        "Khi em đăng nội dung gốc của người khác trên mạng xã hội",
        "Khi em được phỏng vấn cho một bài báo",
        "Khi em tạo ra bản thiết kế trang phục mới cho trường học",
        "Khi em tạo ra một tác phẩm hội họa mới trên lớp"
      ],
      answer: 0
    },
    {
      id: 38,
      type: "single",
      question: "Em đang tạo một biểu đồ thể hiện tỷ lệ phần trăm số điểm mỗi người chơi ghi được so với tổng số điểm đã ghi được trong mùa. Em nên sử dụng loại biểu đồ nào cho dạng so sánh này?",
      options: [
        "Biểu đồ tròn (Pie Chart)",
        "Biểu đồ cột (Column Chart)",
        "Biểu đồ thanh (Bar Chart)",
        "Biểu đồ đường (Line Chart)"
      ],
      answer: 0
    },
    {
      id: 39,
      type: "single",
      question: "Em hãy cho biết, ai có quyền sở hữu đối với hình ảnh mà em tìm thấy trên Internet?",
      options: [
        "Trang web nơi hình ảnh được hiển thị",
        "Công cụ tìm kiếm em đã sử dụng để tìm hình ảnh",
        "Người đã tạo và tải lên hình ảnh",
        "Người viết chú thích cho hình ảnh trực tuyến"
      ],
      answer: 2
    },
    {
      id: 40,
      type: "group_tf",
      question: "Em đang chuẩn bị một bài trình chiếu để trình bày trước lớp. Với mỗi phát biểu, em hãy chọn Có nếu cần trích dẫn nguồn hoặc Không nếu không cần.",
      labels: ["Có", "Không"],
      items: [
        { text: "Em dùng chữ Chúc mừng sinh nhật trong bài trình chiếu của mình", isTrue: false },
        { text: "Em dùng hình ảnh về một siêu anh hùng do một tác giả nổi tiếng tạo ra", isTrue: true },
        { text: "Em trích dẫn một đoạn về số lượng cá voi từ một bài nghiên cứu do National Geographic xuất bản", isTrue: true }
      ]
    },
    {
      id: 41,
      type: "single",
      question: "Em hãy cho biết, thông tin nào nên được đưa vào trích dẫn cho một cuốn sách?",
      options: [
        "Tên sách và tên tác giả",
        "Tên của thư viện và ngày em đọc sách",
        "Bìa sách trông như thế nào và có bao nhiêu trang",
        "Tên của người đã giới thiệu cuốn sách cho em"
      ],
      answer: 0
    },
    {
      id: 42,
      type: "single",
      question: "Em sẽ sử dụng ứng dụng nào để tạo và quản lý bảng tính (Spreadsheet)?",
      options: [
        "Microsoft PowerPoint",
        "Google Sheets",
        "Adobe Illustrator",
        "Apple Pages"
      ],
      answer: 1
    }
  ]
};