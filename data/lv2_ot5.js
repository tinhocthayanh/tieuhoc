window.QUIZ_LESSON_DATA = {
  id: "lv2_ot5",
  level: 2,
  code: "OT5",
  title: {
    training: "LV2 TRAINING 05",
    testing: "LV2 TESTING 05"
  },
  fileName: {
    training: "OT5_TR_LV2",
    testing: "OT5_TE_LV2"
  },
  totalTime: 50 * 60,
  questions: [
   {
    id: 1,
    type: "group_tf",
    question: "Hãy phân loại thiết bị theo chức năng của chúng",
    labels: ["Thiết bị đầu vào", "Thiết bị đầu ra"],
    items: [
      { text: "Chuột", isTrue: true },
      { text: "Bàn di chuột cảm ứng", isTrue: true },
      { text: "Màn hình", isTrue: false },
      { text: "Bàn phím", isTrue: true },
      { text: "Máy in", isTrue: false }
    ]
  },
  {
    id: 2,
    type: "single",
    question: "Phần nào dưới đây hỗ trợ chức năng cơ bản của máy tính và được dùng để chạy các phần khác nhau của máy tính?",
    options: [
      "Hệ điều hành (OS)",
      "Dữ liệu (Data)",
      "Đầu ra (Output)",
      "Đầu vào (Input)"
    ],
    answer: 0
  },
  {
    id: 3,
    type: "group_tf",
    question: "Với mỗi câu phát biểu về cáp và kết nối không dây, hãy chọn Đúng hoặc Sai:",
    labels: ["Đúng", "Sai"],
    items: [
      { text: "Có thể dùng cáp USB để cấp dữ liệu và nguồn điện cho một thiết bị", isTrue: true },
      { text: "Có thể dùng kết nối Bluetooth để cấp dữ liệu và nguồn điện cho một thiết bị", isTrue: false },
      { text: "Có thể dùng bộ chia USB hub để cắm nhiều thiết bị vào cùng một cổng USB duy nhất", isTrue: true }
    ]
  },
  {
    id: 4,
    type: "single",
    question: "Em hãy cho biết, hạn chế của máy tính bảng so với máy tính xách tay là gì?",
    options: [
      "Không thể thực hiện cuộc gọi Video",
      "Không thể chỉnh sửa tài liệu",
      "Không có quyền truy cập email",
      "Một số ứng dụng sẽ không cài đặt được trên máy tính bảng"
    ],
    answer: 3
  },
  {
    id: 5,
    type: "single",
    question: "Bluetooth là gì?",
    options: [
      "Một loại công nghệ dùng phần mềm để kết nối với từ 3 thiết bị trở lên",
      "Một quy trình cài đặt để kết nối hai thiết bị với nhau",
      "Một loại công nghệ cần dùng dây cáp để kết nối với một thiết bị",
      "Công nghệ không dây tầm ngắn dùng để kết nối với một thiết bị"
    ],
    answer: 3
  },
  {
    id: 6,
    type: "multiple",
    question: "Chọn ba thiết bị đầu ra (Output Device). (Chọn 3)",
    options: [
      "Máy in (Printer)",
      "Loa (Speaker)",
      "Bàn di chuột cảm ứng (Touchpad)",
      "Chuột (Mouse)",
      "Bàn phím (Keyboard)",
      "Tai nghe (Headphone)"
    ],
    answers: [0, 1, 5]
  },
  {
    id: 7,
    type: "single",
    question: "Tùy chọn nào dưới đây là thuật ngữ chỉ kết quả mà máy tính tạo ra, chẳng hạn như thông tin, âm thanh và hình ảnh?",
    options: [
      "Đầu ra (Output)",
      "Hệ điều hành (OS)",
      "Bộ nhớ (Memory)",
      "Ổ cứng (Hard Drive)"
    ],
    answer: 0
  },
  {
    id: 8,
    type: "single",
    question: "Có thể dùng loại kết nối nào để kết nối tai nghe không dây với máy tính xách tay?",
    options: [
      "Bluetooth",
      "Intranet",
      "USB",
      "HDMI"
    ],
    answer: 0
  },
  {
    id: 9,
    type: "single",
    question: "Em hãy cho biết, chương trình nào sau đây phải được cài đặt để hệ điều hành máy tính có thể hiểu được một thiết bị máy in mới?",
    options: [
      "Driver",
      "Wizard",
      "Installer",
      "Firewall"
    ],
    answer: 0
  },
  {
    id: 10,
    type: "multiple",
    question: "Em hãy cho biết, tùy chọn nào sau đây là lợi thế của việc sử dụng USB để lưu trữ các tập tin so với lưu trữ điện toán đám mây? (Chọn 2)",
    options: [
      "Các tập tin của em an toàn hơn",
      "USB có thể chứa nhiều dữ liệu hơn",
      "Em không cần kết nối internet để truy cập các tập tin",
      "USB không có giới hạn dung lượng"
    ],
    answers: [0, 2]
  },
  {
    id: 11,
    type: "single",
    question: "Thiết bị vật lý nào có vai trò lưu trữ thông tin cho hệ điều hành, phần mềm và phần cứng?",
    options: [
      "Bộ nguồn",
      "Màn hình",
      "Card âm thanh",
      "Bộ nhớ"
    ],
    answer: 3
  },
  {
    id: 12,
    type: "single",
    question: "Em hãy cho biết, loại giao tiếp nào sau đây cho phép hai thiết bị giao tiếp bằng cách đặt chúng cách nhau trong vòng 2 inch?",
    options: [
      "Bluetooth",
      "Ethernet",
      "WiFi",
      "NFC (Near Field Communication)"
    ],
    answer: 3
  },
  {
    id: 13,
    type: "multiple",
    question: "Em hãy cho biết, tùy chọn nào sau đây là những thiết bị có thể được ghép nối không dây với máy tính? (Chọn 4)",
    options: [
      "Wireless Keyboard",
      "Driver",
      "CD Drive",
      "Wireless Printer",
      "Wired Router",
      "Wireless Mouse",
      "Bluetooth Speakers"
    ],
    answers: [0, 3, 5, 6]
  },
  {
    id: 14,
    type: "single",
    question: "Loại phần mềm hệ thống nào quản lý tất cả các phần mềm và phần cứng trên máy tính?",
    options: [
      "Hệ điều hành (OS)",
      "Phần mềm chống virus",
      "Phần mềm tiện ích (Utility)",
      "Trình điều khiển thiết bị (Driver)"
    ],
    answer: 0
  },
  {
    id: 15,
    type: "multiple",
    question: "Em hãy cho biết, trong các tùy chọn sau, tùy chọn nào là những ưu điểm của điện toán đám mây? (Chọn 4)",
    options: [
      "Khả năng chia sẻ mọi thứ với nhiều người",
      "Tự động sao lưu dự phòng",
      "Truy cập bất cứ nơi nào có kết nối internet",
      "Nhóm quyền truy cập vào cùng một tài liệu",
      "Cần có kết nối internet để hoạt động",
      "Dung lượng lưu trữ có trả phí"
    ],
    answers: [0, 1, 2, 3]
  },
  {
    id: 16,
    type: "group_tf",
    question: "Với mỗi câu phát biểu về XEM MÀN HÌNH LÂU, hãy chọn Đúng hoặc Sai:",
    labels: ["Đúng", "Sai"],
    items: [
      { text: "Khô mắt", isTrue: true },
      { text: "Mỏi cổ", isTrue: true },
      { text: "Mỏi mắt", isTrue: true }
    ]
  }
]
};