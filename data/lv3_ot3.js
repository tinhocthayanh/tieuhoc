window.QUIZ_LESSON_DATA = {
  id: "lv3_ot3",
  level: 3,
  code: "OT3",
  title: {
    training: "LV3 TRAINING 03",
    testing: "LV3 TESTING 03"
  },
  fileName: {
    training: "OT3_TR_LV3",
    testing: "OT3_Test_LV3"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "match",
      question: "Em đang cố xác định người tạo sản phẩm gốc của một số loại nội dung đa phương tiện trực tuyến khác nhau. Em hãy di chuyển chủ sở hữu từ danh sách ở bên trái sang loại đa phương tiện tương ứng ở bên phải.",
      leftTitle: "Chủ sở hữu",
      rightTitle: "Loại đa phương tiện",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Người gửi",
        "Họa sĩ minh họa",
        "Tác giả"
      ],
      right: [
        { label: "Email", capacity: 1 },
        { label: "Tác phẩm nghệ thuật số gốc", capacity: 1 },
        { label: "Bài đăng trên blog", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 2,
      type: "match",
      question: "Em hãy di chuyển từng phím tắt từ danh sách ở bên trái sang trường hợp sử dụng tương ứng ở bên phải.",
      leftTitle: "Phím tắt",
      rightTitle: "Trường hợp sử dụng",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Ctrl + C hoặc CMD + C",
        "Ctrl + V hoặc CMD + V",
        "Alt + Tab hoặc CMD + Tab"
      ],
      right: [
        { label: "Sao chép văn bản hoặc tập tin", capacity: 1 },
        { label: "Dán văn bản hoặc tập tin", capacity: 1 },
        { label: "Chuyển lần lượt sang các ứng dụng đang mở khác", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 3,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang mô tả tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tự động hoàn tất (AutoComplete)",
        "Trích dẫn (Citation)",
        "Tự sửa (AutoCorrect)",
        "Đạo văn (Plagiarism)"
      ],
      right: [
        { label: "Khi tìm kiếm trên Internet, công cụ tìm kiếm đề xuất chó so với mèo khi bạn gõ đến đoạn chó so vớ", capacity: 1 },
        { label: "Cung cấp thông tin về hình ảnh em lấy từ Internet và dùng trong bài tập của mình", capacity: 1 },
        { label: "Khi em soạn một tin nhắn để gửi cho giáo viên của mình, máy tính sửa àv thành và", capacity: 1 },
        { label: "Sử dụng tác phẩm của người khác như là của mình", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 4,
      type: "single",
      question: "Em hãy cho biết, loại trực quan hóa dữ liệu nào là tốt nhất để so sánh các danh mục hoặc nhóm dữ liệu khác nhau?",
      options: [
        "Biểu đồ phân tán (Scatter Plot)",
        "Bảng (Table)",
        "Biểu đồ đường (Line Graphs)",
        "Biểu đồ Histogram"
      ],
      answer: 3
    },
    {
      id: 5,
      type: "match",
      question: "Em hãy di chuyển từng hành động từ danh sách ở bên trái sang phím tắt tương ứng ở bên phải.",
      leftTitle: "Hành động",
      rightTitle: "Phím tắt",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Sao chép (Copy)",
        "Lưu (Save)",
        "Cắt (Cut)",
        "Dán (Paste)",
        "Hoàn tác (Undo)"
      ],
      right: [
        { label: "Ctrl + C", capacity: 1 },
        { label: "Ctrl + S", capacity: 1 },
        { label: "Ctrl + X", capacity: 1 },
        { label: "Ctrl + V", capacity: 1 },
        { label: "Ctrl + Z", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3, 4]
    },
    {
      id: 6,
      type: "single",
      question: "Em hãy cho biết, tính năng tự động sửa lỗi chính tả khi gõ là gì?",
      options: [
        "Tự động sửa (Autocorrect)",
        "Tự động hoàn thành (Autocomplete)",
        "Chú thích cuối trang (Footnote)",
        "Dữ liệu (Data)"
      ],
      answer: 0
    },
    {
      id: 7,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Đúng nếu định nghĩa đó là chính xác hoặc chọn Sai nếu không phải.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Đạo văn (Plagiarism) là sao chép tác phẩm của người khác và giả vờ như đó là của em", isTrue: true },
        { text: "Tự động hoàn thành (AutoComplete) là khi máy tính tự động gợi ý từ ngữ trong khi em gõ", isTrue: true },
        { text: "Tự sửa (AutoCorrect) là khi máy tính tự động sửa đáp án của những bài toán cho em", isTrue: false }
      ]
    },
    {
      id: 8,
      type: "match",
      question: "Em hãy di chuyển mỗi loại dữ liệu từ danh sách ở bên trái sang mô tả tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Bảng tính (Spreadsheet)",
        "Biểu đồ (Chart)",
        "Bảng (Table)"
      ],
      right: [
        { label: "Một chương trình máy tính được dùng để thu thập dữ liệu", capacity: 1 },
        { label: "Một dạng dữ liệu bao gồm đường, thanh, và biểu tượng để chia sẻ thông tin một cách trực quan", capacity: 1 },
        { label: "Một dạng dữ liệu bao gồm các hàng và cột theo thứ tự nhất định", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 9,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang mô tả tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Đồ thị (Graph)",
        "Đạo văn (Plagiarism)",
        "Trích dẫn (Citation)",
        "Bảng (Table)"
      ],
      right: [
        { label: "Một sơ đồ thể hiện các dữ liệu dạng số một cách có tổ chức", capacity: 1 },
        { label: "Sử dụng một nguồn và không chia sẻ nguồn này đến từ đâu", capacity: 1 },
        { label: "Nêu rõ nguồn lấy thông tin", capacity: 1 },
        { label: "Thông tin được sắp xếp và trình bày theo hàng và cột", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 10,
      type: "single",
      question: "Em có thể sử dụng phím tắt nào để dán thông tin sau khi sao chép hoặc cắt?",
      options: [
        "Ctrl + C",
        "Ctrl + Z",
        "Ctrl + V",
        "Ctrl + X"
      ],
      answer: 2
    },
    {
      id: 11,
      type: "single",
      question: "Em có thể sử dụng phím tắt nào để hoàn tác nội dung cuối cùng em đã nhập trong tài liệu?",
      options: [
        "Ctrl + Z",
        "Ctrl + C",
        "Ctrl + X",
        "Ctrl + V"
      ],
      answer: 0
    },
    {
      id: 12,
      type: "single",
      question: "Em hãy cho biết, phát biểu nào sau đây thể hiện sự thiên kiến?",
      options: [
        "Học lập trình máy tính có thể giúp phát triển kỹ năng tư duy phản biện",
        "Ăn rau giúp bạn duy trì lối sống lành mạnh",
        "Sử dụng điện thoại thông minh là cần thiết để mọi người duy trì kết nối",
        "Tôi thích chơi trò chơi điện tử vì chúng rất thú vị"
      ],
      answer: 2
    },
    {
      id: 13,
      type: "single",
      question: "Em sẽ sử dụng hội nghị truyền hình như thế nào để cộng tác kỹ thuật số trong một dự án nhóm?",
      options: [
        "Để thảo luận về nghiên cứu của mỗi thành viên đã thu thập",
        "Để gửi các tập tin lớn cho các thành viên trong nhóm",
        "Để theo dõi bất kỳ liên kết hoặc trang web hữu ích nào",
        "Để bỏ phiếu ẩn danh về một chủ đề dự án"
      ],
      answer: 0
    },
    {
      id: 14,
      type: "single",
      question: "Em hãy cho biết, mục đích của việc đưa chủ đề vào email là gì?",
      options: [
        "Để tóm tắt chủ đề email",
        "Để viết lời chào",
        "Để bao gồm một nhận xét kết thúc",
        "Để chỉ ra chủ đề và mục đích chính của nội dung email"
      ],
      answer: 3
    },
    {
      id: 15,
      type: "single",
      question: "Em hãy cho biết, biểu tượng cảm xúc (Emoji) phù hợp với loại giao tiếp kỹ thuật số nào?",
      options: [
        "Nhắn tin trong ứng dụng cho giáo viên của bạn về bài tập",
        "Tin nhắn văn bản với một người bạn",
        "Email cho các nhà tuyển dụng tiềm năng",
        "Tài liệu nghiên cứu"
      ],
      answer: 1
    },
    {
      id: 16,
      type: "match",
      question: "Với mỗi ví dụ về giao tiếp, em hãy ghép nền tảng giao tiếp kỹ thuật số ở bên trái với ví dụ thích hợp ở bên phải.",
      leftTitle: "Nền tảng giao tiếp",
      rightTitle: "Ví dụ giao tiếp",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Hội thảo video",
        "Email",
        "Tin nhắn trực tiếp"
      ],
      right: [
        { label: "Họp nhóm trực tuyến với các bạn cùng lớp để cùng thực hiện một bài tập nhóm và để mỗi người đều có thể thấy được phần làm của người khác", capacity: 1 },
        { label: "Em cần gửi cho giáo viên một danh sách các câu hỏi lưu trong tập tin tài liệu Word", capacity: 1 },
        { label: "Em có một câu hỏi ngắn cho bạn của mình và muốn được trả lời ngay", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 17,
      type: "match",
      question: "Em hãy di chuyển danh sách công nghệ ở bên trái với cách sử dụng phù hợp ở bên phải tương ứng.",
      leftTitle: "Công nghệ",
      rightTitle: "Cách sử dụng",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Calendars & Scheduling Software (Phần mềm Quản lý lịch)",
        "Video Conferencing (Hội nghị truyền hình)",
        "Email",
        "Cloud Storage (Lưu trữ đám mây)"
      ],
      right: [
        { label: "Người dùng có thể luôn tổ chức và quản lý công việc giữa nhiều người", capacity: 1 },
        { label: "Mọi người có thể cộng tác và chia sẻ thông tin theo thời gian thực, bất kể vị trí địa lý", capacity: 1 },
        { label: "Nhân viên có thể gửi và nhận thông tin liên lạc mọi lúc, mọi nơi", capacity: 1 },
        { label: "Các tập tin có thể được truy cập từ bất cứ nơi nào có kết nối Internet", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 18,
      type: "single",
      question: "Em hãy cho biết, thuật ngữ Thiên kiến (Bias) có nghĩa là gì trong truyền thông kỹ thuật số?",
      options: [
        "Xu hướng ủng hộ một bên hoặc có một quan điểm cụ thể",
        "Một tính năng cho phép em thay đổi cài đặt phông chữ",
        "Một cách để bày tỏ ý kiến trên trực tuyến của em, đặc biệt là phương tiện truyền thông xã hội",
        "Là loại trò chơi trực tuyến được chơi với ít nhất 3 người"
      ],
      answer: 0
    },
    {
      id: 19,
      type: "single",
      question: "Em đang trong một cuộc gọi video, em nên làm gì khi cần rời khỏi máy tính một thời gian ngắn?",
      options: [
        "Mang theo máy tính bên mình",
        "Ngắt lời người nói để cho họ biết em cần nghỉ ngơi",
        "Che máy tính bằng một chiếc khăn",
        "Tắt camera và micro trên thiết bị của em"
      ],
      answer: 3
    },
    {
      id: 20,
      type: "single",
      question: "Em hãy cho biết, ví dụ về giao tiếp bằng lời nói phù hợp trong cuộc gọi điện video là gì?",
      options: [
        "Dùng tay che Micro khi em đang nói",
        "Nói rõ ràng trong khi nhìn vào máy ảnh và Micro của em",
        "Tắt máy ảnh và giữ im lặng trong suốt thời gian đó",
        "Ngắt lời và nói chuyện với mọi người"
      ],
      answer: 1
    },
    {
      id: 21,
      type: "single",
      question: "Em hãy cho biết, định nghĩa của giao tiếp kỹ thuật số giữa các cá nhân là gì?",
      options: [
        "Cách các máy tính nói chuyện với nhau",
        "Xem video trực tuyến",
        "Nói chuyện với trợ lý ảo hoặc Robot",
        "Sử dụng các thiết bị kỹ thuật số để trò chuyện với bạn bè và gia đình"
      ],
      answer: 3
    },
    {
      id: 22,
      type: "single",
      question: "Em được giáo viên giảng bài qua ứng dụng video phát trực tiếp. Ứng dụng cho phép em gửi tin nhắn, bật Camera và Micro. Trong buổi học, có những thời điểm em cần thông báo một cách phù hợp cho giáo viên rằng em đang chăm chú lắng nghe và hiểu bài. Em nên làm gì?",
      options: [
        "Bật Camera lên và nói thành tiếng “Hay lắm”",
        "Bật Micro lên và vỗ tay",
        "Gửi Emoji ra hiệu đồng ý trong phần trò chuyện",
        "Giữ im lặng trong suốt bài trình bày"
      ],
      answer: 2
    },
    {
      id: 23,
      type: "single",
      question: "Em sẽ tìm tên và thông tin liên hệ của ai đó ở đâu trong email?",
      options: [
        "Nội dung (Body)",
        "Địa chỉ (Address)",
        "Chữ ký (Signature)",
        "Chủ đề (Subject)"
      ],
      answer: 2
    },
    {
      id: 24,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào dưới đây là ví dụ về giao tiếp không đồng bộ (Asynchronous Communication)?",
      options: [
        "Nói chuyện điện thoại với ai đó ở múi giờ khác",
        "Chủ trì cuộc họp video cho một nhóm người",
        "Gửi và nhận tin nhắn văn bản",
        "Có một cuộc trò chuyện trực tiếp"
      ],
      answer: 2
    },
    {
      id: 25,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là một ví dụ về giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Một bình luận trên mạng xã hội trả lời câu hỏi từ một người bạn", isTrue: true },
        { text: "Một cuộc gọi điện thoại cho gia sư của em để nhờ trợ giúp về một bài tập", isTrue: true },
        { text: "Một cuộc trò chuyện video giữa em và bạn cùng lớp", isTrue: true }
      ]
    },
    {
      id: 26,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Một email em gửi cho giáo viên để đặt câu hỏi về bài tập được giao", isTrue: true },
        { text: "Một hội thảo video giữa các thành viên trong nhóm của em với một nhóm ở trường học khác", isTrue: true },
        { text: "Một tin nhắn văn bản giữa em và bạn cùng lớp", isTrue: true }
      ]
    },
    {
      id: 27,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về cộng tác kỹ thuật số, hãy chọn Mục đích học tập hoặc Mục đích giải trí để xác định trường hợp sử dụng đúng.",
      labels: ["Mục đích Học tập", "Mục đích Giải trí"],
      items: [
        { text: "Thêm Emoji mặt cười vào tin nhắn của em", isTrue: false },
        { text: "Tham gia hội thảo video với giáo viên và các bạn cùng lớp", isTrue: true },
        { text: "Chia sẻ video hài hước cho bạn cùng lớp về một con gấu đang nằm trên băng", isTrue: false }
      ]
    },
    {
      id: 28,
      type: "match",
      question: "Em viết email cho một công ty để yêu cầu họ giúp đỡ về dự án ở trường. Đây là dạng email có văn phong chuyên nghiệp. Em hãy ghép từng mục ở bên trái vào tùy chọn đúng ở bên phải cho email này.",
      note: "Lưu ý: Có 5 tùy chọn gây nhiễu sẽ để trống.",
      leftTitle: "Mục cần điền",
      rightTitle: "Tùy chọn trả lời",
      slotPlaceholder: "Thả mục vào đây",
      left: [
        "Tới (To)",
        "Chủ đề (Subject)"
      ],
      right: [
        { label: "thebeautysalonnet@gmail.com", capacity: 1 },
        { label: "Cần hỗ trợ dự án của trường", capacity: 1 },
        { label: "myhealthyeats.com", capacity: 1 },
        { label: "@wintersportsc", capacity: 1 },
        { label: "@companypronet.com", capacity: 1 },
        { label: "Companypro.net@gmail.com", capacity: 1 },
        { label: "Hãy giúp ngay", capacity: 1 }
      ],
      correctMap: [0, 1]
    },
    {
      id: 29,
      type: "position",
      question: "Em nên gửi Emoji nào vào phần trò chuyện để thể hiện với diễn giả rằng bạn đồng ý với điều họ nói?",
      image: "assets/img/LV3_OT3/29.jpg",
      target: { x: 67.78, y: 50.62, w: 20.97, h: 47.81 }
    },
    {
      id: 30,
      type: "single",
      question: "Em nên tìm thông tin người soạn email ở vị trí nào?",
      options: [
        "Cc",
        "From",
        "Bcc",
        "To"
      ],
      answer: 1
    },
    {
      id: 31,
      type: "single",
      question: "Em đang dự một hội thảo video trực tiếp. Hội thảo cho phép em gửi tin nhắn, bật camera và nói chuyện qua micro. Em không đồng ý với một ý kiến mà diễn giả đang nói. Em nên làm gì?",
      options: [
        "Lập tức rời hội thảo",
        "Đợi diễn giả trình bày đến một điểm dừng rồi mới nói lên ý kiến của mình",
        "Ngắt lời diễn giả trước khi bài giảng kết thúc",
        "Gửi Emoji ra hiệu từ chối vào phần trò chuyện"
      ],
      answer: 1
    },
    {
      id: 32,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là ví dụ về hoạt động giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Viết ghi chú trong một ứng dụng nhật ký trên máy tính bảng của em", isTrue: false },
        { text: "Sử dụng máy ghi âm để thu lại khi em đọc một bài phát biểu", isTrue: false },
        { text: "Quay video chính mình đọc thuộc lòng một kịch bản", isTrue: false }
      ]
    },
    {
      id: 33,
      type: "single",
      question: "Em đang viết email cho giáo viên để hỏi thăm về điểm của mình. Ví dụ nào sẽ là dòng chủ đề thích hợp nhất?",
      options: [
        "Câu hỏi về điểm",
        "Vì sao?",
        "Chào thầy,",
        "CÓ LỖI RỒI THẦY ƠI"
      ],
      answer: 0
    },
    {
      id: 34,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về mục đích của cộng tác kỹ thuật số, hãy chọn Học tập hoặc Giải trí để xác định trường hợp sử dụng đúng.",
      labels: ["Học tập", "Giải trí"],
      items: [
        { text: "Hey tớ thấy cậu ở trung tâm mua sắm ngày hôm nay đó. Lol có BFF mới nha!", isTrue: false },
        { text: "Cảm ơn cậu đã giúp tớ làm bài tập về nhà hôm nay", isTrue: true },
        { text: "Rian đang tìm bạn của mình ở đâu tại trận ⚽ nhưng rồi cậu ấy phải ❌", isTrue: false },
        { text: "Orson bảo rằng bạn ấy sẽ quay lại ngay sau khi nói chuyện với giáo viên", isTrue: true }
      ]
    },
    {
      id: 35,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu điều đó là phù hợp trong giao tiếp kỹ thuật số hoặc chọn Không nếu không phù hợp.",
      labels: ["Có", "Không"],
      items: [
        { text: "Em trả lời email của giáo viên bằng ngôn ngữ nhắn tin kiểu KLQ cho “không liên quan”", isTrue: false },
        { text: "Em nhập “LÀM ƠN GIÚP TỚ” trong dòng chủ đề khi yêu cầu sự giúp đỡ từ bạn cùng lớp", isTrue: false },
        { text: "Em dùng Emoji kiểu đảo mắt khi trả lời câu hỏi của thầy Hiệu trưởng về kế hoạch tập luyện của nhóm", isTrue: false }
      ]
    },
    {
      id: 36,
      type: "group_tf",
      question: "Em hãy cho biết, những ảnh hưởng phổ biến của bắt nạt trực tuyến (Cyberbullying) là gì?",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Giảm sự tự tin và lòng tự trọng", isTrue: true },
        { text: "Cảm giác buồn bã, lo lắng hoặc trầm cảm", isTrue: true },
        { text: "Cải thiện các mối quan hệ xã hội và tình bạn bền chặt hơn", isTrue: false },
        { text: "Thành công trong học tập và điểm số được cải thiện", isTrue: false }
      ]
    },
    {
      id: 37,
      type: "group_tf",
      question: "Với mỗi nguồn trên mạng, em hãy chọn Có nếu nguồn đó có thể thu thập dữ liệu của em hoặc chọn Không nếu không thể.",
      labels: ["Có", "Không"],
      items: [
        { text: "Trò chơi", isTrue: true },
        { text: "Khảo sát", isTrue: true },
        { text: "Bộ câu hỏi", isTrue: true },
        { text: "Ứng dụng giáo dục", isTrue: true }
      ]
    },
    {
      id: 38,
      type: "single",
      question: "Em cần thực hiện bước đầu tiên để đảm bảo rằng dấu chân kỹ thuật số (Digital Footprint) của em được tích cực. Em nên làm gì?",
      options: [
        "Yêu cầu báo cáo tín dụng từ ba cơ quan tín dụng",
        "Chặn bài đăng của những người bạn không biết trên mạng xã hội",
        "Thỉnh thoảng tìm kiếm bản thân trên Internet",
        "Yêu cầu từng trang mạng xã hội xóa các bài đăng về mình"
      ],
      answer: 2
    },
    {
      id: 39,
      type: "single",
      question: "Em hãy cho biết, tại sao một môi trường làm việc tiện dụng theo công thái học là quan trọng?",
      options: [
        "Cho phép em không cần nghỉ ngơi khi sử dụng máy tính",
        "Giúp thiết bị chạy nhanh hơn và hiệu quả hơn",
        "Làm giảm nguy cơ chấn thương và ngăn ngừa sự khó chịu về thể chất",
        "Đảm bảo em trông thật phong cách khi sử dụng công nghệ"
      ],
      answer: 2
    },
    {
      id: 40,
      type: "group_tf",
      question: "Với mỗi phát biểu về việc chụp ảnh người khác, em hãy chọn Có nếu em cần được họ cho phép hoặc chọn Không nếu không cần.",
      labels: ["Có", "Không"],
      items: [
        { text: "Những hàng người đứng chờ thật dài tại công viên giải trí", isTrue: false },
        { text: "Những cầu thủ trên sân trong một trận bóng rổ", isTrue: false },
        { text: "Những người trong khu giữ đồ ở phòng Gym", isTrue: true }
      ]
    },
    {
      id: 41,
      type: "single",
      question: "Em nên làm gì nếu nhận được tin nhắn không phù hợp hoặc không an toàn khi trực tuyến?",
      options: [
        "Gửi một tin nhắn trả lời có ý nghĩa",
        "Không làm gì cả, đó không phải là vấn đề",
        "Chụp ảnh màn hình và cho người lớn đáng tin cậy xem càng sớm càng tốt",
        "Tắt máy tính của em ngay lập tức"
      ],
      answer: 2
    },
    {
      id: 42,
      type: "single",
      question: "Em hãy cho biết, trong trường hợp nào em nên xin phép trước khi đăng ảnh của một ai đó lên mạng?",
      options: [
        "Em nên xin phép trong mọi tình huống",
        "Khi người đó có một công việc quan trọng",
        "Khi người đó là người lạ",
        "Khi người đó đang làm điều gì đáng xấu hổ"
      ],
      answer: 0
    }
  ]
};