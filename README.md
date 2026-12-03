# Dự án Ôn tập Tin học IC3 Spark Tiểu học

Ứng dụng web tĩnh hỗ trợ học sinh tiểu học luyện tập (`Training`) và thi thử (`Testing`) chứng chỉ **IC3 Spark** qua các cấp độ `LV1`, `LV2`, `LV3`.

## Cấu trúc thư mục

```text
tieuhoc-main/
├── index.html                  # Trang chủ (màn hình khóa + chọn cấp độ)
├── quiz.html                   # Giao diện làm bài dùng chung cho mọi bài & chế độ
├── admin.html                  # Trang quản trị giáo viên (HS, báo cáo lớp, bộ câu hỏi)
├── pages/
│   ├── chon_bai_LV1.html       # Chọn bài Cấp độ 1
│   ├── chon_bai_LV2.html       # Chọn bài Cấp độ 2
│   └── chon_bai_LV3.html       # Chọn bài Cấp độ 3
├── assets/
│   ├── css/
│   │   ├── admin.css           # CSS trang quản trị giáo viên & mẫu in A4
│   │   ├── home.css            # CSS trang chủ
│   │   ├── login.css           # CSS màn hình đăng nhập học sinh
│   │   ├── selector.css        # CSS dùng chung cho các trang chọn bài
│   │   └── styles.css          # CSS dùng chung cho quiz.html
│   ├── js/
│   │   ├── admin.js            # Logic quản trị: CRUD HS, báo cáo lớp, sửa bộ câu hỏi
│   │   ├── home.js             # Logic mở khóa trang chủ
│   │   ├── icons.js            # Thư viện biểu tượng SVG hiện đại
│   │   ├── selector.js         # Logic chọn bài & chế độ dùng chung
│   │   └── quiz-engine.js      # Engine làm bài, lưu phiên, lịch sử nộp, auto-fit, chấm điểm
│   └── img/                    # Hình ảnh minh họa câu hỏi và giao diện
├── data/
│   ├── students.csv            # Danh sách học sinh (Tên, Lớp, Trường)
│   ├── lessons-manifest.js     # Danh mục bài học & trạng thái sẵn sàng
│   ├── lv1_ot1.js ...          # Dữ liệu câu hỏi Cấp độ 1 (mỗi bài 1 tệp)
│   └── lv2_ot1.js ...          # Dữ liệu câu hỏi Cấp độ 2 (mỗi bài 1 tệp)
├── archive/                    # Bản nháp giao diện cũ & ghi chú lịch sử
├── TOM_TAT_VA_DANH_GIA.md      # Báo cáo khảo sát & đánh giá trước khi tái cấu trúc
└── README.md
```

## Cách chạy cục bộ

Vì trang làm bài tải danh sách học sinh bằng `fetch('data/students.csv')`, nên chạy qua một máy chủ HTTP tĩnh cục bộ (ví dụ Python, Node, VS Code Live Server, hoặc PowerShell):

```powershell
# Ví dụ với Python (nếu đã cài):
python -m http.server 8080
```

Sau đó mở `http://localhost:8080/` (mật khẩu mở khóa mặc định ở trang chủ: `0123`).

## Cách mở một bài học trực tiếp

`quiz.html` nhận 2 tham số query:
- `lesson`: mã bài học (ví dụ `lv1_ot1`, `lv2_gm1`)
- `mode`: `training` (mặc định) hoặc `testing`

Ví dụ: `quiz.html?lesson=lv1_ot1&mode=training`

## Cách thêm bài học mới (ví dụ Cấp độ 3)

1. Tạo tệp dữ liệu `data/lv3_ot1.js` theo cấu trúc chuẩn (`window.QUIZ_LESSON_DATA = { id, level, code, title, fileName, totalTime, questions }`).
2. Cập nhật `available: true` cho `lv3_ot1` trong `data/lessons-manifest.js`.
3. Đường dẫn ảnh (nếu có) đặt trong `assets/img/...`.
