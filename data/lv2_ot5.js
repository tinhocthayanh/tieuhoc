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
      question: "Với mỗi câu phát biểu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Bắt nạt trên mạng xảy ra trong tình huống gặp mặt trực tiếp", isTrue: false },
        { text: "Bắt nạt trên mạng là một điều bình thường diễn ra với trẻ nhỏ", isTrue: false },
        { text: "Bắt nạt trên mạng chỉ xảy ra trên mạng xã hội", isTrue: false }
      ]
    },
    {
      id: 2,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai với mỗi phát biểu về nội dung kỹ thuật số.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Mọi thứ trên mạng đều là thật", isTrue: false },
        { text: "Mọi thứ trên mạng đều không an toàn", isTrue: false },
        { text: "Xem nội dung không an toàn có thể làm thay đổi suy nghĩ của em", isTrue: true }
      ]
    },
    {
      id: 3,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai với mỗi phát biểu về việc xem màn hình lâu.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Cải thiện dáng người", isTrue: false },
        { text: "Tăng cường thị lực", isTrue: false },
        { text: "Ảnh hưởng chất lượng giấc ngủ", isTrue: true }
      ]
    },
    {
      id: 4,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào là cách để tạo mật khẩu mạnh? (Chọn 2)",
      options: [
        "Không sử dụng mật khẩu duy nhất cho các tài khoản quan trọng",
        "Sử dụng thông tin cá nhân như địa chỉ hoặc số điện thoại",
        "Sử dụng một cụm từ dễ suy nghĩ ra",
        "Sử dụng hỗn hợp các chữ cái và ký hiệu"
      ],
      answers: [0, 3]
    },
    {
      id: 5,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây sẽ giúp người dùng tránh được các nội dung độc hại trực tuyến?",
      options: [
        "Sử dụng mật khẩu yếu",
        "Không mở các email đính kèm lạ",
        "Nhấp vào các banner quảng cáo",
        "Chia sẻ thông tin cá nhân"
      ],
      answer: 1
    },
    {
      id: 6,
      type: "match",
      question: "Em hãy ghép nối từng thuật ngữ ở bên trái với định nghĩa tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Dữ liệu cá nhân",
        "Chấn thương do áp lực lặp đi lặp lại",
        "Sử dụng phương tiện truyền thông theo cách cân bằng"
      ],
      right: [
        { label: "Tên, địa chỉ, mật khẩu của em", capacity: 1 },
        { label: "Dùng bàn tay quá nhiều gây tổn thương cổ tay và ngón tay của em", capacity: 1 },
        { label: "Sử dụng thời gian trực tuyến và ngoại tuyến một cách lành mạnh", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 7,
      type: "single",
      question: "Em hãy cho biết, HTTPS của trang web cho ta biết điều gì?",
      options: [
        "Một trang web do chính phủ giám sát",
        "Một trang web không an toàn",
        "Một trang web có các mối đe dọa tiềm ẩn",
        "Một trang web an toàn"
      ],
      answer: 3
    },
    {
      id: 8,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là ví dụ về bắt nạt trực tuyến hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Đăng video gây bẽ mặt về một người nào đó trên mạng xã hội", isTrue: true },
        { text: "Gửi các hình ảnh gây tổn thương qua các tin nhắn/bình luận trên mạng", isTrue: true },
        { text: "Đánh bại người chơi mới trong trò chơi điện tử", isTrue: false }
      ]
    },
    {
      id: 9,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào nên được sử dụng với phương tiện truyền thông xã hội để giúp bảo vệ danh tính cá nhân?",
      options: [
        "Danh tính bí mật",
        "Nhóm công khai",
        "Nhóm riêng tư",
        "Cài đặt quyền riêng tư"
      ],
      answer: 3
    },
    {
      id: 10,
      type: "single",
      question: "Em hãy cho biết, phát biểu nào sau đây mô tả chính xác một trang web an toàn?",
      options: [
        "Một trang web xử lý và bảo vệ thông tin cá nhân của em",
        "Một trang web thường xuyên được giám sát bởi chính phủ",
        "Một trang web cho phép tải xuống dữ liệu nhanh hơn",
        "Một trang web ít có khả năng bị sập"
      ],
      answer: 0
    },
    {
      id: 11,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về nội dung kỹ thuật số không an toàn, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Xem nội dung không thích hợp trên mạng luôn là một hành vi cố ý", isTrue: false },
        { text: "Quay lại trang không thích hợp là một cách hay để đảm bảo nội dung đó đúng là không an toàn", isTrue: false },
        { text: "Nếu nói cho cha/mẹ hoặc giáo viên biết khi em nhìn thấy nội dung không thích hợp trên mạng, em sẽ gặp rắc rối", isTrue: false }
      ]
    },
    {
      id: 12,
      type: "single",
      question: "Em hãy xác định tùy chọn nào là nội dung kỹ thuật số không an toàn?",
      options: [
        "Blog nơi giáo viên của em đề xuất các đầu sách",
        "Phòng chat bàn luận về bạo lực",
        "Video chỉ em cách làm bánh cupcake",
        "Trang web đố vui về địa lý"
      ],
      answer: 1
    },
    {
      id: 13,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào là phát biểu đúng về phần mềm độc hại?",
      options: [
        "Phần mềm độc hại bao gồm virus và tất cả các mối đe dọa máy tính khác",
        "Phần mềm độc hại chỉ có virus",
        "Phần mềm độc hại chỉ có ransomware",
        "Phần mềm độc hại chỉ các mối đe dọa máy tính không phải là virus"
      ],
      answer: 0
    },
    {
      id: 14,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về kết quả do dùng máy tính trong thời gian dài, em hãy chọn Có hoặc Không.",
      labels: ["Có", "Không"],
      items: [
        { text: "Khô mắt", isTrue: true },
        { text: "Đau cổ", isTrue: true },
        { text: "Mắt nhìn bị mờ", isTrue: true }
      ]
    }
  ]
};