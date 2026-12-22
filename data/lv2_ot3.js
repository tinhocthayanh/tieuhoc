window.QUIZ_LESSON_DATA = {
  id: "lv2_ot3",
  level: 2,
  code: "OT3",
  title: {
    training: "LV2 TRAINING 03",
    testing: "LV2 TESTING 03"
  },
  fileName: {
    training: "OT3_TR_LV2",
    testing: "OT3_TE_LV2"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai cho mỗi phát biểu về quy tắc chọn hình ảnh phù hợp trong tài liệu và bài trình chiếu.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Hình ảnh nên bị vỡ nét", isTrue: false },
        { text: "Hình ảnh nên liên quan đến chủ đề", isTrue: true },
        { text: "Hình ảnh nên có dấu ẩn mờ (Watermark) từ các trang kho hình ảnh", isTrue: false }
      ]
    },
    {
      id: 2,
      type: "position",
      question: "Em làm việc cho tiệm bánh Benny's Bakery. Em đã thêm 4 ảnh mẫu vào Menu nhưng thực tế chỉ cần 1 ảnh. Em nên giữ lại hình ảnh nào?",
      image: "assets/img/LV2_OT3/2.svg",
      target: { x: 51.67, y: 27.78, w: 19.17, h: 57.41 }
    },
    {
      id: 3,
      type: "match",
      question: "Em hãy ghép nối từng thuật ngữ ở bên trái sang định nghĩa tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Căn lề (Alignment)",
        "Đề mục (Heading)",
        "Đoạn văn (Paragraph)",
        "Danh sách (List)"
      ],
      right: [
        { label: "Kiểm soát cách hiển thị và hướng của một mục, ví dụ như đoạn văn hoặc hình ảnh", capacity: 1 },
        { label: "Một từ, cụm từ hoặc câu tóm tắt nội dung sẽ trình bày ở phần tiếp theo", capacity: 1 },
        { label: "Một chuỗi các câu đều liên quan đến một chủ đề duy nhất", capacity: 1 },
        { label: "Một chuỗi các mục có ký hiệu hoặc số ở đầu", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 4,
      type: "position",
      question: "Em hãy chọn vị trí đề mục (Heading) trong tài liệu sau.",
      image: "assets/img/LV2_OT3/4.jpg",
      target: { x: 7.94, y: 33.72, w: 72.66, h: 5.07 }
    },
    {
      id: 5,
      type: "match",
      question: "Em hãy ghép nối từng thuật ngữ ở bên trái sang định nghĩa tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tiêu đề (Title)",
        "Căn lề (Alignment)",
        "Trang chiếu (Slide)",
        "Trang (Page)"
      ],
      right: [
        { label: "Một đoạn mô tả ngắn về trang web, xuất hiện ở phía trên đầu cửa sổ trình duyệt", capacity: 1 },
        { label: "Cách sắp xếp hoặc đặt vị trí văn bản", capacity: 1 },
        { label: "Một trang đơn lẻ của một bài trình chiếu", capacity: 1 },
        { label: "Một tài liệu có thể hiển thị bằng trình duyệt", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 6,
      type: "group_tf",
      question: "Em hãy chọn dạng danh sách đánh số hoặc danh sách có ký hiệu đầu hàng cho từng tình huống sau.",
      labels: ["Danh sách đánh số", "Danh sách có ký hiệu đầu hàng"],
      items: [
        { text: "Danh sách những món đồ ăn nhẹ em yêu thích", isTrue: false },
        { text: "Danh sách hướng dẫn cách nướng bánh quy", isTrue: true },
        { text: "Danh sách các bước lắp ráp một món đồ chơi mới", isTrue: true },
        { text: "Danh sách các món đồ em cần xếp vào hành lý để đi chơi", isTrue: false },
        { text: "Danh sách các loài vật có trong sở thú", isTrue: false }
      ]
    },
    {
      id: 7,
      type: "single",
      question: "Em nên dùng loại định dạng nào để nhấn mạnh một từ trên trang web?",
      options: [
        "Phông in đậm",
        "Danh sách đánh số",
        "Phông chữ nhỏ",
        "Gạch ngang giữa thân chữ (Strikethrough)"
      ],
      answer: 0
    },
    {
      id: 8,
      type: "position",
      question: "Em được yêu cầu tạo một bài trình chiếu về các chú chó đang chơi đùa. Em hãy chọn hình ảnh phù hợp nhất với chủ đề này trong phần trả lời.",
      image: "assets/img/LV2_OT3/8.jpg",
      target: { x: 58.68, y: 3.75, w: 34.72, h: 44.38 }
    },
    {
      id: 9,
      type: "position",
      question: "Em hãy cho biết, ứng dụng nào được dùng để tạo bài trình chiếu?",
      image: "assets/img/LV2_OT3/9.jpg",
      target: { x: 50.56, y: 28.44, w: 14.44, h: 41.56 }
    },
    {
      id: 10,
      type: "match",
      question: "Em hãy ghép nối từng thuật ngữ về tạo nội dung ở bên trái sang định nghĩa tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tiêu đề (Title)",
        "Căn lề (Alignment)",
        "Đoạn văn (Paragraph)"
      ],
      right: [
        { label: "Tóm tắt các ý chính trong nội dung của em", capacity: 1 },
        { label: "Tính năng cho phép người dùng căn đều từng dòng văn bản", capacity: 1 },
        { label: "Một chuỗi các câu nói về một chủ đề cụ thể", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 11,
      type: "single",
      question: "Khi viết tài liệu, em nên dùng gì để cho người đọc biết về nội dung sẽ được trình bày trong từng phần?",
      options: [
        "Tiêu đề (Title)",
        "Tóm lược (Summary)",
        "Đoạn văn (Paragraph)",
        "Đề mục (Heading)"
      ],
      answer: 3
    },
    {
      id: 12,
      type: "single",
      question: "Khi em chia sẻ tài liệu trực tuyến với ai đó, em quyết định những quyền mà người đó có. Em hãy cho biết, quyền nào cho phép ai đó xem tài liệu nhưng không được thực hiện thay đổi đối với tài liệu?",
      options: [
        "Xem tài liệu (View Document)",
        "Tạo nhận xét (Make Comments)",
        "Chỉnh sửa tài liệu (Edit Document)",
        "Sao chép tài liệu (Copy Document)"
      ],
      answer: 0
    },
    {
      id: 13,
      type: "single",
      question: "Em hãy cho biết, thẻ nào trong các tùy chọn sau cho phép thêm một video vào bài trình chiếu PowerPoint?",
      options: [
        "Home",
        "Design",
        "File",
        "Insert"
      ],
      answer: 3
    },
    {
      id: 14,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây biểu diễn tiêu đề cột trong Excel?",
      options: [
        "Số La Mã (Roman Numerals)",
        "Ký tự (Letters)",
        "Con số (Numbers)",
        "Màu sắc (Colors)"
      ],
      answer: 1
    },
    {
      id: 15,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào trong chương trình Microsoft Word cho phép người khác đọc hoặc chỉnh sửa bản sao tập tin của em?",
      options: [
        "Save As",
        "Export",
        "Share",
        "Save"
      ],
      answer: 2
    },
    {
      id: 16,
      type: "single",
      question: "Em hãy cho biết, hành động nào trong các tùy chọn sau được dùng để di chuyển một Slide trong PowerPoint?",
      options: [
        "Nhấp (Click) và kéo (Drag) một Slide sang vị trí mới",
        "Reset bài trình chiếu",
        "Tính năng Layout",
        "Tính năng Reorder Slides Appropriately"
      ],
      answer: 0
    },
    {
      id: 17,
      type: "single",
      question: "Khi em sao chép hoặc di chuyển văn bản từ một tài liệu, em hãy cho biết, tùy chọn nào sau đây được máy tính sử dụng để tạm thời lưu trữ văn bản đã được sao chép?",
      options: [
        "USB Drive",
        "GPU",
        "Driver",
        "Clipboard"
      ],
      answer: 3
    },
    {
      id: 18,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây sẽ tăng độ rộng cột trong Excel? (Chọn 2)",
      options: [
        "Nhấp chuột một lần (Single Click) lên ranh giới cột",
        "Nhấp (Click) và kéo (Drag) chuột lên ranh giới cột",
        "Sử dụng tổ hợp phím Ctrl+Shift+R",
        "Nhấp đúp chuột (Double Click) lên ranh giới cột"
      ],
      answers: [1, 3]
    },
    {
      id: 19,
      type: "single",
      question: "Em hãy cho biết, tính năng nào trong chương trình Microsoft Word cho phép tìm và thay thế các từ trong toàn bộ tài liệu?",
      options: [
        "Redo",
        "Undo",
        "Spelling & Grammar",
        "Replace"
      ],
      answer: 3
    },
    {
      id: 20,
      type: "single",
      question: "Em hãy cho biết, nhấp chuột ba lần vào vùng chọn (Selection Area) trong tài liệu Word sẽ dẫn đến hành động nào sau đây?",
      options: [
        "Chọn toàn bộ tài liệu",
        "Chọn một đoạn văn bản duy nhất",
        "Chọn một dòng duy nhất",
        "Chọn một từ duy nhất"
      ],
      answer: 0
    },
    {
      id: 21,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây sẽ di chuyển con trỏ xuống hàng bên dưới trong Excel?",
      options: [
        "Shift",
        "Tab",
        "Backspace",
        "Enter"
      ],
      answer: 3
    },
    {
      id: 22,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây được dùng để biểu diễn tiêu đề dòng trong Excel?",
      options: [
        "Màu sắc (Colors)",
        "Ký tự (Letters)",
        "Con số (Numbers)",
        "Số La Mã (Roman Numerals)"
      ],
      answer: 2
    },
    {
      id: 23,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai cho mỗi phát biểu về các loại danh sách khác nhau.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Nên dùng danh sách đánh số khi thứ tự các mục đóng vai trò quan trọng", isTrue: true },
        { text: "Danh sách đánh số dùng để biểu thị các bước trong một quy trình", isTrue: true },
        { text: "Danh sách có ký hiệu đầu hàng dùng để chỉ ra các ý chính trong văn bản", isTrue: true },
        { text: "Nên dùng danh sách có ký hiệu đầu hàng khi thứ tự các mục đóng vai trò quan trọng", isTrue: false }
      ]
    },
    {
      id: 24,
      type: "single",
      question: "Em hãy cho biết, chức năng nào trong PowerPoint cho phép em áp dụng một hiệu ứng chuyển Slide (Transition) cho tất cả các Slide trong bài trình chiếu?",
      options: [
        "Advance Slide",
        "Timing Duration",
        "Apply To All",
        "Effect Options"
      ],
      answer: 2
    },
    {
      id: 25,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây có thể được thực hiện trong thẻ Animation của PowerPoint? (Chọn 2)",
      options: [
        "Thay đổi thứ tự của các hiệu ứng hoạt hình phát đầu tiên trên một Slide",
        "Nhập hiệu ứng hoạt hình từ các chương trình khác",
        "Tạo tùy chỉnh hiệu ứng hoạt hình (Animations) từ các tập tin (Files) trên máy tính",
        "Thay đổi thời gian khi phát hiệu ứng hoạt hình (Animations)"
      ],
      answers: [0, 3]
    },
    {
      id: 26,
      type: "single",
      question: "Em hãy cho biết, thẻ nào trong các tùy chọn sau có thể chứa các tùy chọn trình chiếu?",
      options: [
        "Review",
        "Home",
        "Slide Show",
        "File"
      ],
      answer: 2
    },
    {
      id: 27,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào là ứng dụng đám mây?",
      options: [
        "Microsoft Word",
        "Văn bản sửa đổi",
        "Google tài liệu",
        "Notepad"
      ],
      answer: 2
    },
    {
      id: 28,
      type: "single",
      question: "Em hãy cho biết, văn bản được thêm vào bảng (Table) trong tài liệu Word như thế nào?",
      options: [
        "Văn bản được nhập thủ công khi người dùng nhấp chuột vào ô và bắt đầu nhập",
        "Văn bản được chèn qua thẻ Insert",
        "Văn bản không khả dụng cho bảng trong tài liệu Word",
        "Văn bản được nhập tự động"
      ],
      answer: 0
    },
    {
      id: 29,
      type: "single",
      question: "Trong chương trình Microsoft Word, khi một hình ảnh được chọn, các Handle nhỏ xuất hiện xung quanh đường viền của hình ảnh. Em hãy cho biết, chức năng của các Handle là gì?",
      options: [
        "Thêm đường viền (Border) cho hình ảnh",
        "Thay đổi kích thước hình ảnh",
        "Thêm các kiểu dáng (Style) cho hình ảnh",
        "Cắt (Crop) hình ảnh"
      ],
      answer: 1
    },
    {
      id: 30,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào là tính năng tìm kiếm cho phép em tìm kiếm các từ dựa trên các mẫu và trình tự cụ thể?",
      options: [
        "Go To",
        "Undo",
        "Replace",
        "Wildcard Characters (Ký tự đại diện)"
      ],
      answer: 0
    },
    {
      id: 31,
      type: "single",
      question: "Em hãy cho biết, trong Microsoft Word, tùy chọn nào cho biết lỗi chính tả?",
      options: [
        "Một vòng tròn màu đỏ",
        "Một đường lượn sóng màu đỏ",
        "Một vòng tròn màu xanh lam",
        "Một đường lượn sóng màu xanh"
      ],
      answer: 1
    },
    {
      id: 32,
      type: "single",
      question: "Em hãy cho biết, tính năng nào được sử dụng với tính năng Find, sẽ thay thế văn bản sau khi nó được tìm thấy?",
      options: [
        "Thu hồi (Retrieve)",
        "Thay thế (Substitute)",
        "Thay thế (Replace)",
        "Thay đổi (Change)"
      ],
      answer: 2
    },
    {
      id: 33,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về hoạt động giao tiếp trên môi trường số, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Phép xã giao trên môi trường số là bộ quy tắc giúp định hướng cách mọi người tương tác xã hội trên mạng", isTrue: true },
        { text: "Vì em đang không giao tiếp mặt đối mặt nên tôn trọng là điều không cần thiết", isTrue: false },
        { text: "Đồng cảm là khả năng thấu hiểu rằng phía sau thiết bị bên kia là một con người thật và có cảm xúc", isTrue: true }
      ]
    },
    {
      id: 34,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai với mỗi phát biểu về việc giao tiếp kỹ thuật số.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Đồng cảm là khả năng thấu hiểu và chia sẻ cảm xúc với người khác", isTrue: true },
        { text: "Quy tắc ứng xử kỹ thuật số là quy tắc ứng xử đúng đắn trên Internet", isTrue: true },
        { text: "Tôn trọng là khi em mong một việc gì đó xảy ra hai lần", isTrue: false }
      ]
    },
    {
      id: 35,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây là đúng khi nói về tập tin đính kèm email? (Chọn 2)",
      options: [
        "Em chỉ có thể đính kèm một tập tin cho mỗi email",
        "Không có giới hạn về kích thước của các tập tin đính kèm",
        "Người nhận email có thể tải xuống tập tin đính kèm",
        "Các tập tin như hình ảnh, video và tài liệu có thể được đính kèm"
      ],
      answers: [2, 3]
    },
    {
      id: 36,
      type: "single",
      question: "Em nên phản hồi như thế nào cho phù hợp với một bài đăng trên diễn đàn mạng hỏi về những sở thích cá nhân của mọi người?",
      options: [
        "Sưu tập đồng xu là sở thích của tôi. Jack thu thập tem, anh ta sống trên con phố lớn trong khu. Bạn có muốn tôi kể ra những đồng xu đáng giá mà Jack có không?",
        "Tôi thu thập tem. Hãy cho tôi biết bạn sống ở đâu, tôi sẽ đến tận nhà và cho bạn xem bộ sưu tập tem của tôi",
        "TÔ I THÍCH CHƠI ĐIỆN TỬ VỚI BẠN MINH! CHÚNG TÔ I CHƠI KHI LÀM XONG BÀI TẬP!",
        "Tôi thích chơi bóng chày với bạn bè sau giờ học. Có thể tôi sẽ tham gia đội tuyển khu vực địa phương mùa tới"
      ],
      answer: 3
    }
  ]
};