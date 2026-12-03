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
    question: "Cộng tác là gì?",
    options: [
        "Nhanh chóng làm xong bài tập được giao",
        "Đạt được điểm số cao nhất",
        "Làm việc độc lập",
        "Chia sẻ ý tưởng với người khác"
    ],
    answer: 3
},

{
    id: 2,
    type: "multiple",
    question: "Hai yếu tố để cộng tác thành công là gì? (Chọn 2)",
    options: [
        "Điều chỉnh cấu trúc bài",
        "Chỉnh sửa câu chữ",
        "Giao tiếp rõ ràng",
        "Lắng nghe"
    ],
    answers: [2, 3]
},

{
    id: 3,
    type: "single",
    question: "Đâu là yếu tố cốt yếu để cộng tác thành công qua mạng?",
    options: [
        "Mọi người có nguồn gốc giống nhau và sống cùng khu vực",
        "Mọi người cùng tuổi và luôn đồng thuận",
        "Mọi người làm việc độc lập và offline",
        "Mọi người đều đóng góp vai trò và trách nhiệm"
    ],
    answer: 3
},

{
    id: 4,
    type: "single",
    question: "Phản hồi là gì?",
    options: [
        "Cùng nhau làm bài tập theo nhóm",
        "Đưa ra các đề xuất để cải thiện kết quả",
        "Cạnh tranh thành tích cao nhất",
        "Chia sẻ bớt khối lượng công việc"
    ],
    answer: 1
},

{
    id: 5,
    type: "single",
    question: "Em đang làm việc trên một dự án nhóm. Tính năng nào cho phép em chọn mức độ mỗi người có thể tương tác với tập tin?",
    options: [
        "Nhập tài liệu (Import)",
        "Bảo vệ tài liệu (Protect)",
        "Quyền chia sẻ (Sharing permissions)",
        "Xuất tài liệu (Export)"
    ],
    answer: 2
},

{
    id: 6,
    type: "single",
    question: "Như thế nào gọi là Hack (tấn công xâm nhập)?",
    options: [
        "Tải ứng dụng đáng tin cậy",
        "Chơi game trực tuyến",
        "Dùng máy tính công cộng",
        "Xâm nhập vào một hệ thống máy tính"
    ],
    answer: 3
},

{
    id: 7,
    type: "group_tf",
    question: "Khi bắt gặp hành vi bắt nạt trên mạng (Cyberbullying), bạn nên phản ứng thế nào?",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Liên hệ và hỏi thăm người bị bắt nạt.", isTrue: true },
        { text: "Trả đũa người có hành vi bắt nạt.", isTrue: false },
        { text: "Dừng lại và nói chuyện này cho người lớn.", isTrue: true }
    ]
},

{
    id: 8,
    type: "match",
    question: "Ghép các ví dụ sau với thuật ngữ tương ứng:",
    left: [
        "Địa chỉ nhà khi mua hàng trên mạng là ví dụ về:",
        "Tên tài khoản và mật khẩu dùng để đăng nhập tài khoản email là ví dụ về:",
        "Thông tin liên kết với hoạt động của bạn được máy chủ web thu thập về hoạt động:"
    ],
    right: [
        { label: "Nội dung điền vào biểu mẫu", capacity: 1 },
        { label: "Thông tin xác thực", capacity: 1 },
        { label: "Cookie", capacity: 1 }
    ],
    correctMap: [0, 1, 2]
},

{
    id: 9,
    type: "group_tf",
    question: "Với mỗi câu phát biểu về việc XEM MÀN HÌNH LÂU, hãy chọn Đúng hoặc Sai?",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Bạn có thể bị đau cổ và vai", isTrue: true },
        { text: "Bạn có thể phát triển bệnh mù màu", isTrue: false },
        { text: "Bạn có thể bị đau đầu.", isTrue: true }
    ]
},

{
    id: 10,
    type: "match",
    question: "Hãy di chuyển thiết bị vào khả năng thu hình/tiếng tương ứng:",
    left: [
        "Webcam",
        "Chuông cửa thông minh",
        "Loa thông minh"
    ],
    right: [
        { label: "Quay người ngồi trước bàn phím và thu âm gần", capacity: 1 },
        { label: "Quay video và thu âm những người ở trước nhà", capacity: 1 },
        { label: "Có thể ghi âm những người ở gần xung quanh và thường không quay được video", capacity: 1 }
    ],
    correctMap: [0, 1, 2]
},

{
    id: 11,
    type: "group_tf",
    question: "Phân loại An toàn hoặc Không an toàn:",
    labels: ["An toàn", "Không an toàn"],
    items: [
        { text: "Tập tin đính kèm mà bạn nhận từ người lạ", isTrue: false },
        { text: "Xem video cổ vũ hành vi gây hại", isTrue: false },
        { text: "Nội dung hướng dẫn cách vẽ một con rồng", isTrue: true },
        { text: "Trò chơi mang tính giáo dục", isTrue: true }
    ]
},

{
    id: 12,
    type: "group_tf",
    question: "Phát biểu về tính an toàn của nội dung kỹ thuật số:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Liên kết trong email luôn an toàn", isTrue: false },
        { text: "Mã hóa là một loại bảo mật", isTrue: true },
        { text: "Biểu tượng ổ khóa trên thanh địa chỉ của trình duyệt cho biết đó là web bảo mật", isTrue: true }
    ]
},
{
    id: 13,
    type: "multiple",
    question: "Đâu là hai ví dụ về hành vi hack? (Chọn 2)",
    options: [
        "Hỏi xin mật khẩu của người khác",
        "Dùng email gửi đi một loại virus máy tính có khả năng làm hại máy tính của người khác",
        "Dùng một chương trình để truy cập vào máy tính của người khác mà chưa được phép",
        "Dùng tài khoản chung"
    ],
    answers: [1, 2]
},

{
    id: 14,
    type: "group_tf",
    question: "Đây có phải là dữ liệu an toàn để chia sẻ công khai không?",
    labels: ["Có", "Không"],
    items: [
        { text: "Mật khẩu của bạn", isTrue: false },
        { text: "Tên của bạn", isTrue: true },
        { text: "Trường học của bạn", isTrue: false },
        { text: "Ngày sinh của bạn", isTrue: false }
    ]
},

{
    id: 15,
    type: "group_tf",
    question: "Phát biểu về hành vi hack:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Xâm nhập hệ thống máy tính được coi là hành vi hack", isTrue: true },
        { text: "Lập trình ứng dụng nhắn tin tự động là hack", isTrue: false },
        { text: "Tải trò chơi về máy là hack", isTrue: false }
    ]
},

{
    id: 16,
    type: "group_tf",
    question: "Tác hại của việc xem màn hình lâu:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Có thể gây tự ti", isTrue: true },
        { text: "Có thể ảnh hưởng các kỹ năng xã hội", isTrue: true },
        { text: "Có thể giúp cải thiện kết quả học tập", isTrue: false }
    ]
},

{
    id: 17,
    type: "single",
    question: "Đâu là triệu chứng của Chấn thương do áp lực lặp đi lặp lại (RSI)?",
    options: [
        "Sốt",
        "Bàn tay bị tê",
        "Căng mỏi mắt",
        "Vấn đề tiêu hóa"
    ],
    answer: 1
},

{
    id: 18,
    type: "group_tf",
    question: "Với mỗi phát biểu về bắt nạt trên mạng (Cyberbullying) hãy xác định ĐÚNG hoặc SAI:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Hành vi cố ý gây bẽ mặt người khác bằng chia sẻ thông tin riêng tư", isTrue: true },
        { text: "Đây là hành vi trái luật và bị cơ quan hành pháp xử lý nghiêm trọng", isTrue: true },
        { text: "Hành vi gửi, đăng hoặc chia sẻ nội dung ác ý", isTrue: true }
    ]
},

{
    id: 19,
    type: "group_tf",
    question: "Các phát biểu về nội dung kỹ thuật số KHÔNG an toàn sau đây là ĐÚNG hay Sai:",
    labels: ["Đúng", "Sai"],
    items: [
        {
            text: "Xem video quay hành vi bạo lực là AN TOÀN vì không trực tiếp tham gia",
            isTrue: false
        },
        {
            text: "Nói chuyện với người lạ trong phòng chat là an toàn vì không phải gặp trực tiếp",
            isTrue: false
        },
        {
            text: "Đọc các nội dung thù địch làm giảm khả năng chấp nhận sự khác biệt trong bạn",
            isTrue: true
        }
    ]
},

{
    id: 20,
    type: "group_tf",
    question: "Phát biểu chung về bắt nạt:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Bắt nạt trên mạng xảy ra trong tình huống gặp mặt trực tiếp", isTrue: false },
        { text: "Bắt nạt trên mạng là một điều bình thường với trẻ nhỏ", isTrue: false },
        { text: "Bắt nạt trên mạng chỉ xảy ra trên mạng xã hội", isTrue: false }
    ]
},

{
    id: 21,
    type: "group_tf",
    question: "Phát biểu về nội dung kỹ thuật số hãy chọn ĐÚNG hoặc SAI:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Mọi thứ trên mạng đều là thật", isTrue: false },
        { text: "Mọi thứ trên mạng đều không an toàn", isTrue: false },
        { text: "Xem nội dung không an toàn có thể thay đổi suy nghĩ của bạn", isTrue: true }
    ]
},

{
    id: 22,
    type: "group_tf",
    question: "Tác động của việc xem màn hình quá lâu:",
    labels: ["Đúng", "Sai"],
    items: [
        { text: "Cải thiện dáng người", isTrue: false },
        { text: "Tăng cường thị lực", isTrue: false },
        { text: "Ảnh hưởng chất lượng giấc ngủ", isTrue: true }
    ]
},

{
    id: 23,
    type: "single",
    question: "Khi đang dùng mạng xã hội thì có người gửi cho bạn một vài dòng tin nhắn không phù hợp. Bạn nên phản ứng thế nào?",
    options: [
        "Yêu cầu họ dừng lại",
        "Trả lời công khai",
        "Lơ đi",
        "Dừng lại và nói chuyện này cho người lớn"
    ],
    answer: 3
},

{
    id: 24,
    type: "multiple",
    question: "Em hãy cho biết, trong các tuỳ chọn sau, tuỳ chọn nào là cách để tạo mật khẩu mạnh? (Chọn 2)",
    options: [
        "Dùng cụm từ dễ đoán",
        "Sử dụng hỗn hợp chữ và ký hiệu",
        "Không sử dụng mật khẩu duy nhất cho các tài khoản quan trọng",
        "Dùng thông tin cá nhân như địa chỉ hoặc số điện thoại"
    ],
    answers: [1, 2]
},
{
    id: 25,
    type: "single",
    question: "Em hãy cho biết, tùy chọn nào sau đây sẽ giúp người dùng tránh được các nội dung độc hại trực tuyến?",
    options: [
        "Chia sẻ thông tin cá nhân",
        "Không mở email đính kèm lạ",
        "Dùng mật khẩu yếu",
        "Nhấp vào các banner quảng cáo"
    ],
    answer: 1
},

{
    id: 26,
    type: "match",
    question: "Ghép thuật ngữ với định nghĩa:",
    left: [
        "Sử dụng phương tiện truyền thông theo cách cân bằng",
        "Dữ liệu cá nhân",
        "Chấn thương do áp lực lặp đi lặp lại"
    ],
    right: [
        {
            label: "Sử dụng thời gian trực tuyến và ngoại tuyến một cách lành mạnh",
            capacity: 1
        },
        {
            label: "Tên của bạn, địa chỉ của bạn, mật khẩu của bạn",
            capacity: 1
        },
        {
            label: "Dùng bàn tay quá nhiều gây tổn thương cổ tay và ngón tay của bạn",
            capacity: 1
        }
    ],
    correctMap: [0, 1, 2]
},

{
    id: 27,
    type: "single",
    question: "HTTPS cho ta biết điều gì?",
    options: [
        "Một trang Web do chính phủ giám sát",
        "Một trang Web không an toàn",
        "Một trang Web có mối đe dọa tiềm ẩn",
        "Một trang Web an toàn"
    ],
    answer: 3
},

{
    id: 28,
    type: "group_tf",
    question: "Với mỗi câu phát biểu, hãy chọn Có nếu đó là ví dụ về bắt nạt trên mạng hoặc Không nếu không phải.",
    labels: ["Có", "Không"],
    items: [
        {
            text: "Đăng video gây bẽ mặt về một người nào đó trên mạng xã hội",
            isTrue: true
        },
        {
            text: "Gửi các hình ảnh gây tổn thương qua các tin nhắn/bình luận trên mạng",
            isTrue: true
        },
        {
            text: "Đánh bại người chơi mới trong trò chơi điện tử",
            isTrue: false
        }
    ]
},

{
    id: 29,
    type: "single",
    question: "Em hãy cho biết, trong các tùy chọn sau, tùy chọn nào nên được sử dụng với phương tiện truyền thông xã hội để giúp bảo vệ danh tính cá nhân?",
    options: [
        "Cài đặt quyền riêng tư",
        "Nhóm riêng tư",
        "Danh tính bí mật",
        "Nhóm công khai"
    ],
    answer: 0
},

{
    id: 30,
    type: "single",
    question: "Em hãy cho biết, phát biểu nào sau đây mô tả chính xác một trang web an toàn?",
    options: [
        "Một trang web ít có khả năng bị sập",
        "Một trang web xử lý và bảo vệ thông tin cá nhân của em",
        "Một trang web cho phép tải xuống dữ liệu nhanh hơn",
        "Một trang web được giám sát bởi chính phủ"
    ],
    answer: 1
},

{
    id: 31,
    type: "group_tf",
    question: "Một trang web thường xuyên được giám sát bởi chính phủ. Với mỗi câu phát biểu về nội dung kỹ thuật số không an toàn, hãy chọn Đúng hoặc Sai.",
    labels: ["Đúng", "Sai"],
    items: [
        {
            text: "Xem nội dung không thích hợp trên mạng luôn là một hành vi cố ý",
            isTrue: false
        },
        {
            text: "Quay lại trang không thích hợp là một cách hay để đảm bảo nội dung đó đúng là không an toàn",
            isTrue: false
        },
        {
            text: "Nếu nói cho cha mẹ hoặc giáo viên biết khi bạn nhìn thấy nội dung không thích hợp trên mạng, bạn sẽ gặp rắc rối",
            isTrue: false
        }
    ]
},

{
    id: 32,
    type: "single",
    question: "Xác định nội dung KHÔNG an toàn:",
    options: [
        "Video dạy làm bánh",
        "Trang đố vui",
        "Blog sách",
        "Phòng chat bàn luận bạo lực"
    ],
    answer: 3
},

{
    id: 33,
    type: "single",
    question: "Em hãy cho biết, trong các tùy chọn sau, tùy chọn nào là phát biểu đúng về phần mềm độc hại?",
    options: [
        "Phần mềm độc hại chỉ các mối đe dọa máy tính không phải là Virus",
        "Phần mềm độc hại chỉ có Virus",
        "Phần mềm độc hại chỉ có Ransomware",
        "Phần mềm độc hại bao gồm Virus và tất cả các mối đe dọa máy tính khác"
    ],
    answer: 3
},

{
    id: 34,
    type: "single",
    question: "Đâu là thiết bị đầu vào?",
    options: [
        "Loa",
        "Máy in",
        "Micro",
        "Máy chiếu"
    ],
    answer: 2
},

{
    id: 35,
    type: "multiple",
    question: "Em hãy cho biết, những thiết bị nào sau đây phụ thuộc nhiều vào công nghệ lưu trữ điện toán đám mây? (Chọn 2)",
    options: [
        "Tablet",
        "Desktop",
        "Smartphone",
        "Laptop"
    ],
    answers: [0, 2]
},

{
    id: 36,
    type: "single",
    question: "Em hãy cho biết, tùy chọn nào sau đây là một lợi thế lớn của máy tính bảng?",
    options: [
        "Tính di động",
        "Bộ nhớ",
        "Sức mạnh",
        "Khả năng lưu trữ"
    ],
    answer: 0
},
]
};