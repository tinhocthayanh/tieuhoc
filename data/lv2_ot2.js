window.QUIZ_LESSON_DATA = {
  id: "lv2_ot2",
  level: 2,
  code: "OT2",
  title: {
    training: "LV2 TRAINING 02",
    testing: "LV2 TESTING 02"
  },
  fileName: {
    training: "OT2_TR_LV2",
    testing: "OT2_Test_LV2"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "group_tf",
      question: "Với mỗi ví dụ, em hãy chọn Có nếu là ví dụ về kỹ năng ứng xử đúng mực hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Một người bạn rất biết lắng nghe và cố gắng thấu hiểu cảm xúc của người khác", isTrue: true },
        { text: "Một thầy/cô không trả lời email sau vài tháng", isTrue: false },
        { text: "Một học sinh cư xử tốt bụng với mọi người khi ở trước mặt, nhưng nói những điều sai sự thật và làm người khác tổn thương trên mạng", isTrue: false }
      ]
    },
    {
      id: 2,
      type: "group_tf",
      question: "Em hãy chọn Có nếu đó là dữ liệu an toàn mà em có thể chia sẻ trên mạng hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Mật khẩu của em", isTrue: false },
        { text: "Tên của em", isTrue: true },
        { text: "Trường học của em", isTrue: false },
        { text: "Ngày sinh của em", isTrue: false }
      ]
    },
    {
      id: 3,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về hành vi hack, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Xâm nhập vào một hệ thống máy tính được coi là hành vi hack", isTrue: true },
        { text: "Lập trình để tạo ra một ứng dụng có thể tự động gửi tin nhắn cho bạn bè được coi là hành vi hack", isTrue: false },
        { text: "Tải trò chơi về máy tính của em được coi là hành vi hack", isTrue: false }
      ]
    },
    {
      id: 4,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào là những hành vi sử dụng công nghệ kỹ thuật số ở trường học phù hợp? (Chọn 2)",
      options: [
        "Học sinh không nên đánh cắp hoặc làm hư hại tài sản của người khác",
        "Học sinh nên chia sẻ mật khẩu cho nhau biết",
        "Học sinh và giáo viên không nên dùng mạng xã hội trong lớp học",
        "Học sinh nên mở loa ngoài khi xem video, thay vì đeo tai nghe"
      ],
      answers: [0, 2]
    },
    {
      id: 5,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào sau đây là dịch vụ dựa trên Internet?",
      options: [
        "Thư điện tử (Email)",
        "Chia đôi màn hình chơi game (Split-Screen Gaming)",
        "Bách khoa toàn thư (Encyclopedia)",
        "Microsoft"
      ],
      answer: 0
    },
    {
      id: 6,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây là những thông tin thuộc dấu chân kỹ thuật số? (Chọn 2)",
      options: [
        "Email mà em gửi đi",
        "Trang web mà em truy cập",
        "Cuộc gọi điện thoại mà em nhận được",
        "Bài tập ở trường mà em nộp"
      ],
      answers: [0, 1]
    },
    {
      id: 7,
      type: "single",
      question: "Khi tham gia trực tuyến, có người gửi cho em tin nhắn khiếm nhã. Em nên phản ứng như thế nào cho phù hợp?",
      options: [
        "Phớt lờ tin nhắn và không nói cho ai biết",
        "Trả lời lại và yêu cầu người kia dừng hành vi của họ",
        "Trả lời theo cách công khai",
        "Dừng lại và nói chuyện này cho người lớn"
      ],
      answer: 3
    },
    {
      id: 8,
      type: "multiple",
      question: "Em hãy cho biết, vì sao người dùng nên bảo vệ danh tính trực tuyến của họ? (Chọn 2)",
      options: [
        "Người dùng luôn nói thật khi trực tuyến",
        "Người dùng thường không sử dụng hình ảnh thật của họ",
        "Internet có bộ nhớ lâu dài",
        "Người dùng không cần bảo vệ danh tính trực tuyến"
      ],
      answers: [1, 2]
    },
    {
      id: 9,
      type: "single",
      question: "Em đặt mua một game mới nhưng khi nhận được thì phát hiện rằng đó là một bản sao chép trái phép, không phải game chính hãng. Tùy chọn nào sau đây là cách phản ứng thích hợp của một công dân tốt trên môi trường kỹ thuật số?",
      options: [
        "Yêu cầu hoàn tiền và thông báo cho cửa hàng rằng game em nhận được không phải loại chính hãng",
        "Trước khi cài đặt, thiết lập tường lửa cho máy tính để chặn kết nối đến Internet",
        "Chạy phần mềm chống virus cho đĩa game rồi mới cài đặt, vì có thể có virus trong game",
        "Loan tin trên mạng xã hội để mọi người biết nơi mua được bản sao giá rẻ của trò chơi đó"
      ],
      answer: 0
    },
    {
      id: 10,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Bình luận, hình ảnh và các thông tin khác mà em đăng trên mạng được gọi là dấu chân kỹ thuật số của em", isTrue: true },
        { text: "Em có thể xóa vĩnh viễn những bình luận tiêu cực khỏi Internet bất cứ khi nào em muốn", isTrue: false },
        { text: "Mỗi bài tập ở trường mà em hoàn thành đều là một phần của dấu chân kỹ thuật số", isTrue: false }
      ]
    },
    {
      id: 11,
      type: "single",
      question: "Em đang tìm một số thông tin trên mạng nhưng kết quả trả về không cung cấp thông tin mà em cần. Em nên làm gì?",
      options: [
        "Đóng trình duyệt của em",
        "Kiểm tra kết nối Internet của em",
        "Dùng từ đồng nghĩa để thay đổi thuật ngữ tìm",
        "Bấm vào đường liên kết của những kết quả quảng cáo"
      ],
      answer: 2
    },
    {
      id: 12,
      type: "single",
      question: "Khi bắt đầu làm dự án nghiên cứu, giáo viên gửi cho em https://www.natgeokids.com để sử dụng. Em hãy cho biết, em đã nhận được gì từ giáo viên?",
      options: [
        "Một tác giả",
        "Tiêu đề một trang",
        "Một URL",
        "Mã nguồn"
      ],
      answer: 2
    },
    {
      id: 13,
      type: "multiple",
      question: "Khi thực hiện tìm kiếm trên web, em nên thực hiện các bước nào để giúp tinh chỉnh phạm vi tìm kiếm khi không tìm được kết quả phù hợp? (Chọn 2)",
      options: [
        "Nhấp vào một quảng cáo",
        "Thử lại mà không thay đổi gì cả",
        "Dùng các bộ lọc",
        "Dùng từ đồng nghĩa hoặc các từ thay thế khác"
      ],
      answers: [2, 3]
    },
    {
      id: 14,
      type: "single",
      question: "Em có thể làm gì để lưu lại trang web khi muốn quay lại sau?",
      options: [
        "Cố nhớ vào lần đăng nhập tới",
        "Đánh dấu trang (Bookmark) cho URL đó",
        "Nói cho một người em biết",
        "Nhờ ai đó gợi nhắc cho em"
      ],
      answer: 1
    },
    {
      id: 15,
      type: "match",
      question: "Em hãy ghép nối từng mục đích ở bên trái với ví dụ về nội dung trực tuyến tương ứng ở bên phải.",
      leftTitle: "Mục đích",
      rightTitle: "Ví dụ nội dung trực tuyến",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Giao tiếp",
        "Giải trí",
        "Cung cấp thông tin"
      ],
      right: [
        { label: "Phần mềm/ứng dụng nhắn tin tức thời (Instant Message)", capacity: 1 },
        { label: "Trò chơi trực tuyến", capacity: 1 },
        { label: "Trang hướng dẫn", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 16,
      type: "single",
      question: "Em hãy cho biết, trang web cho phép chơi game trực tuyến miễn phí là loại trang web gì?",
      options: [
        "Giải trí",
        "Thông tin",
        "Mạng xã hội",
        "Giao tiếp"
      ],
      answer: 0
    },
    {
      id: 17,
      type: "single",
      question: "Khi nghiên cứu để làm bài tập, em tìm thấy một trang web có thông tin liên quan mà em muốn dùng. Giáo viên yêu cầu em đính kèm URL đó vào bài nộp. Tùy chọn nào bên dưới là ví dụ về một URL?",
      options: [
        "http://www.natgeokids.com/visit-the-mountains",
        "com.NatgeoKids.www",
        "NatgeoKids.com",
        "www.natgeokids"
      ],
      answer: 0
    },
    {
      id: 18,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về trình duyệt web, hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Dấu trang (Bookmark) cho phép người dùng điều hướng lại các trang web yêu thích của họ", isTrue: true },
        { text: "Chức năng tải lại cho phép người dùng truy cập một trang web mà họ thường xem", isTrue: false },
        { text: "Tự động điền (Autofill) cho phép trình duyệt tự động điền thông tin mà không phải gõ lại", isTrue: true }
      ]
    },
    {
      id: 19,
      type: "match",
      question: "Em mở trình duyệt web trên máy tính để hoàn thành một dự án nghiên cứu. Em hãy ghép các hành động đúng ở bên trái vào câu tương ứng ở bên phải để hoàn thành các câu sau.",
      keepRightOrder: true,
      leftTitle: "Từ / Cụm từ",
      rightTitle: "Câu cần điền",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "điều hướng đến",
        "tải lại",
        "đánh dấu trang"
      ],
      right: [
        { label: "Để bắt đầu tìm kiếm, em phải _____________ một trang trên Internet.", capacity: 1 },
        { label: "Em đang đọc tài liệu nghiên cứu thì trang bị đứng hoàn toàn, nên em phải ______________ trang đó.", capacity: 1 },
        { label: "Em muốn sau này có thể truy cập lại vào trang web, nên em ________________ trang web.", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 20,
      type: "single",
      question: "Em đang đọc một bài viết trên trang web. Bên dưới bài viết đó có nhiều đường liên kết cung cấp thêm thông tin ngoài. Em nên bấm vào liên kết nào để tìm hiểu về người viết bài báo?",
      options: [
        "Chính sách quyền riêng tư (Privacy Policy)",
        "Tác giả (Author)",
        "Điều khoản sử dụng (Terms of Use)",
        "Phiên bản di động (Mobile Version)"
      ],
      answer: 1
    },
    {
      id: 21,
      type: "match",
      question: "Em hãy ghép nối từng mục đích ở bên trái với hoạt động trực tuyến tương ứng ở bên phải.",
      leftTitle: "Mục đích",
      rightTitle: "Hoạt động trực tuyến",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Giao tiếp",
        "Thông tin",
        "Giải trí"
      ],
      right: [
        { label: "Gửi email cho giáo viên của em về bài tập bị thiếu", capacity: 1 },
        { label: "Dùng Google Scholar để tìm kiếm một chủ đề cho bài tập", capacity: 1 },
        { label: "Xem đoạn video hài hước về một chú chó đi xe máy", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 22,
      type: "group_tf",
      question: "Với mỗi câu phát biểu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Mục đích của video hài hước là để cung cấp thông tin", isTrue: false },
        { text: "Mục đích của việc gửi email là để giao tiếp", isTrue: true },
        { text: "Mục đích của các bài báo tin tức trên mạng là để giải trí", isTrue: false }
      ]
    },
    {
      id: 23,
      type: "single",
      question: "Em muốn mua một vật phẩm mới cho trò chơi trực tuyến yêu thích của mình và vật phẩm đó sẽ được khuyến mãi trong 5 phút nữa. Em đã mở sẵn trang đó ra chờ. Khi hết 5 phút đó, em nên làm gì để nhanh chóng hiển thị mức giá mới?",
      options: [
        "In trang đó ra",
        "Đánh dấu trang đó",
        "Gửi email cho công ty bán hàng",
        "Tải lại trang"
      ],
      answer: 3
    },
    {
      id: 24,
      type: "match",
      question: "Em hãy ghép nối từng thuật ngữ ở bên trái sang định nghĩa tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Điều hướng (Navigate)",
        "Biểu mẫu (Form)",
        "Dấu trang (Bookmark)",
        "Tải lại (Reload)"
      ],
      right: [
        { label: "Khám phá để nắm rõ một ứng dụng hoặc trang web", capacity: 1 },
        { label: "Một cửa sổ hoặc màn hình chứa rất nhiều trường hoặc ô trống để nhập dữ liệu", capacity: 1 },
        { label: "Lưu địa chỉ một trang web trong danh sách yêu thích (Favorite)", capacity: 1 },
        { label: "Cung cấp bản mới nhất của trang web", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 25,
      type: "single",
      question: "Trong các tùy chọn sau, tùy chọn nào là định nghĩa cho hành động “điều hướng trên Internet”?",
      options: [
        "Lưu URL để tham khảo trong tương lai",
        "Gửi dữ liệu hoặc tập tin từ máy tính của em",
        "Nhấp và xem qua các tài nguyên",
        "Cập nhật những gì đang được hiển thị"
      ],
      answer: 2
    },
    {
      id: 26,
      type: "single",
      question: "Em hãy cho biết, chương trình nào sau đây sử dụng từ khóa để tìm kết quả trong các trang web trên Internet?",
      options: [
        "Trình chặn cửa sổ bật lên (Pop-up Blocker)",
        "Diễn đàn (Forum)",
        "Phần mềm diệt virus (Antivirus Software)",
        "Công cụ tìm kiếm (Search Engine)"
      ],
      answer: 3
    },
    {
      id: 27,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai cho từng phát biểu về việc tinh chỉnh phạm vi tìm kiếm trên web.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Công cụ tìm kiếm thực hiện tìm theo đúng trình tự từ khóa mà em nhập vào", isTrue: false },
        { text: "Khi thêm từ OR, công cụ tìm kiếm sẽ kết hợp nhiều kết quả tìm kiếm thành một", isTrue: true },
        { text: "Kết quả tìm kiếm trả phí (Ads) trông giống các kết quả tìm kiếm không trả phí và được sắp xếp chung với nhau", isTrue: false }
      ]
    },
    {
      id: 28,
      type: "group_tf",
      question: "Em hãy chọn Có nếu là tùy chọn nhằm mục đích giải trí hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Sách điện tử", isTrue: true },
        { text: "Hướng dẫn sử dụng", isTrue: false },
        { text: "Meme", isTrue: true },
        { text: "Lời chứng thực (Testimonial)", isTrue: false }
      ]
    },
    {
      id: 29,
      type: "single",
      question: "Em hãy cho biết, điều nào sau đây là sự khác biệt giữa Wiki và Forum?",
      options: [
        "Forum là một phần của trang web, trong khi Wiki tạo nên toàn bộ trang web",
        "Forum cho phép em nói về một chủ đề cụ thể trong khi Wiki thì không",
        "Wiki là một phần của trang web, trong khi Forum tạo nên toàn bộ trang web",
        "Wiki cho phép em nói về một chủ đề cụ thể trong khi Forum thì không"
      ],
      answer: 0
    },
    {
      id: 30,
      type: "single",
      question: "Giáo viên yêu cầu em tìm hiểu về rừng mưa nhiệt đới và chia sẻ những điều học được với bạn cùng lớp thông qua một bài trình chiếu. Mục đích của bài trình chiếu này là gì?",
      options: [
        "Để giải trí",
        "Để giao tiếp",
        "Để cung cấp thông tin",
        "Để thuyết phục"
      ],
      answer: 2
    },
    {
      id: 31,
      type: "multiple",
      question: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về công cụ tìm kiếm?<br>(Chọn 2)",
      options: [
        "Safari",
        "Bing",
        "Google",
        "Firefox"
      ],
      answers: [1, 2]
    },
    {
      id: 32,
      type: "group_tf",
      question: "Với mỗi câu phát biểu về cách sử dụng hình ảnh phù hợp trong tài liệu và bài trình chiếu, em hãy chọn Đúng hoặc Sai.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Hình ảnh nên phù hợp với đối tượng khán giả", isTrue: true },
        { text: "Hình ảnh nên đặt gần những nội dung văn bản phù hợp nhất", isTrue: true },
        { text: "Hình ảnh nên hài hước và không cần liên quan đến chủ đề", isTrue: false }
      ]
    },
    {
      id: 33,
      type: "group_tf",
      question: "Em hãy chọn Đúng hoặc Sai với phát biểu về cách thức định dạng tài liệu.",
      labels: ["Đúng", "Sai"],
      items: [
        { text: "Tiêu đề tài liệu nên được đặt ở đầu trang", isTrue: true },
        { text: "Việc định dạng văn bản, như in đậm, in nghiêng, màu chữ và kích thước to nhỏ, có thể giúp xác định thứ tự tầm quan trọng cho các phần khác nhau ở tài liệu", isTrue: true },
        { text: "Dùng kích cỡ phông chữ khác nhau cho từng đoạn văn giúp dễ đọc và hiểu những phần quan trọng nhất của tài liệu", isTrue: false }
      ]
    },
    {
      id: 34,
      type: "position",
      question: "Em làm việc tại tiệm bánh Doe's Bakery. Người chủ nhờ em đổi danh sách Menu từ kiểu có ký hiệu đầu hàng thành đánh số. Trên tài liệu Word, tùy chọn nào là danh sách có ký hiệu đầu hàng?",
      image: "assets/img/LV2_OT2/34.jpg",
      target: { x: 0.24, y: 7.89, w: 38.35, h: 79.45 }
    },
    {
      id: 35,
      type: "single",
      question: "Em đang chuẩn bị một bài trình chiếu dài 5 phút, mỗi trang chiếu sẽ có một hình ảnh. Em nên làm gì để cung cấp thông tin về từng hình ảnh?",
      options: [
        "Đổi màu nền",
        "Đính kèm chú thích",
        "Viết một đoạn văn dài về từng ảnh",
        "Dùng phông chữ đậm"
      ],
      answer: 1
    },
    {
      id: 36,
      type: "single",
      question: "Em nên định dạng tiêu đề như thế nào để trông nổi bật hơn?",
      options: [
        "Đổi định dạng thành in đậm",
        "Đính siêu liên kết (Hyperlink) vào tiêu đề",
        "Chuyển tiêu đề xuống cuối trang",
        "Giảm kích cỡ phông chữ"
      ],
      answer: 0
    }
  ]
};