# Tóm Tắt & Đánh Giá Sơ Bộ Dự Án Ôn Tập IC3 Spark (`tieuhoc-main`)

> Tài liệu này được tạo từ quá trình kiểm tra mã nguồn tĩnh toàn bộ thư mục dự án và chạy thử thực tế qua máy chủ HTTP cục bộ (`http://127.0.0.1:8099/`).

---

## 1. Tổng quan dự án

- **Mục tiêu:** Ứng dụng web tĩnh hỗ trợ học sinh tiểu học ôn tập (`Training`) và thi thử (`Testing`) chứng chỉ Tin học **IC3 Spark** theo 3 cấp độ (`LV1`, `LV2`, `LV3`).
- **Công nghệ sử dụng:**
  - Thuần **HTML / CSS / Vanilla JavaScript** (không dùng framework, không có `package.json`, không có công cụ build hay backend riêng).
  - Tải danh sách học sinh từ `students.csv` bằng `fetch('students.csv')` (có dữ liệu dự phòng `DEFAULT_STUDENTS` gồm 6 học sinh mẫu nếu không tải được CSV).
  - Gửi kết quả bài làm lên Google Sheets thông qua **Google Apps Script** (`fetch(SERVER_CONFIG.url, { method: 'POST', mode: 'no-cors', ... })`).
  - Dùng Google Fonts (`Baloo 2`, `Nunito`, `Roboto Mono`).

---

## 2. Cấu trúc thư mục & tệp hiện có

| Thành phần | Tệp tiêu biểu | Số lượng / Chi tiết |
|---|---|---|
| Trang chủ & chọn cấp độ | `index.html` | 1 trang: màn hình khóa mật khẩu (`0123`, mã hóa Base64 `"MDEyMw=="`) + 3 thẻ cấp độ (LV1, LV2, LV3) + liên kết Google Sheets ẩn ở icon 🌈 |
| Trang chọn bài | `chon_bai_LV1.html`, `chon_bai_LV2.html`, `chon_bai_LV3.html` | 3 trang chọn chế độ (`Training` / `Testing`) và bài học (`OT*`, `GM*`) |
| Bộ đề Cấp độ 1 (LV1) | `lv1_ot1..ot3_{training,testing}.html`, `lv1_gm1..gm2_{training,testing}.html` | **10 tệp** (`OT1`: 30 câu, `OT2`: 30 câu, `OT3`: 38 câu, `GM1`: 30 câu, `GM2`: 30 câu) |
| Bộ đề Cấp độ 2 (LV2) | `lv2_ot1..ot5_{training,testing}.html`, `lv2_gm1..gm2_{training,testing}.html` | **14 tệp** (`OT1`–`OT4`: 36 câu/bài, `OT5`: 16 câu, `GM1`–`GM2`: 33 câu/bài) |
| Bộ đề Cấp độ 3 (LV3) | *(Chưa có tệp)* | **0 tệp** (`chon_bai_LV3.html` trỏ tới `lv3_ot1..ot5_{training,testing}.html` nhưng chưa được tạo) |
| Dữ liệu học sinh | `students.csv` | 621 dòng (**620 học sinh** với các cột `Tên học sinh,Lớp,Trường`) |
| Tài nguyên ảnh | `img/` (`LV1_OT1/`, `LV1_OT2/`, `LV1_OT3/`, và ảnh gốc), `browser.png`, `email.png`, `giphy.gif`, `google.png` | Toàn bộ **58 đường dẫn ảnh cục bộ** được tham chiếu trong các tệp HTML đều tồn tại đầy đủ (0 ảnh thiếu) |
| Ghi chú & bản nháp | `note`, `temp2_matrix.html`, `temp2_matrix_login_smooth.html`, `temp4_cosmic.html` | Tệp `note` ghi nhận trạng thái hoàn thành LV1–LV2 và nghi ngờ lỗi làm lại; các tệp `temp*` là mẫu giao diện/khung thử nghiệm |

### Các dạng câu hỏi được hỗ trợ trong engine quiz
- `single`: Trắc nghiệm 1 đáp án (văn bản hoặc hình ảnh `img:...`, có thể kèm ảnh minh họa `mockup`).
- `multiple`: Trắc nghiệm nhiều đáp án.
- `tf`: Đúng / Sai.
- `group_tf`: Bảng nhiều mệnh đề Đúng / Sai (hoặc Mạnh / Yếu...).
- `match`: Kéo-thả hoặc bấm nối cặp (1-1 hoặc phân nhóm có `capacity`).
- `position`: Chọn vị trí/tọa độ phần trăm (`x, y, w, h`) trên hình ảnh minh họa.

---

## 3. Kết quả chạy thử thực tế

Đã khởi chạy máy chủ HTTP tĩnh cục bộ tại `http://127.0.0.1:8099/` và kiểm thử bằng trình duyệt thực tế (không bấm nút `📤 Nộp bài` để tránh gửi dữ liệu thử nghiệm vào Google Sheets thật của giáo viên):

1. **Trang chủ (`index.html`):**
   - Tải HTTP 200. Nhập mật khẩu `0123` mở khóa thành công sang giao diện chọn 3 cấp độ (`LV1`, `LV2`, `LV3`).
   - Ghi nhận nhỏ về hiển thị: ở khung hình ban đầu khi mới tải, thẻ khóa (`Cánh Cửa Tri Thức`) có độ trễ/hiệu ứng CSS khiến phần chữ chưa hiện ngay trong ảnh chụp đầu tiên dù DOM vẫn tương tác được.
2. **Luồng LV1 Training (`chon_bai_LV1.html` → `lv1_ot1_training.html`):**
   - `students.csv` tải thành công **620 học sinh** (`✅ Đã tải thành công 620 học sinh`), bộ lọc Trường → Lớp → chữ cái tên hoạt động trơn tru.
   - Câu 1 hiển thị đủ 4 ảnh (`img/LV1_OT1/11.jpg`, `12.png`, `13.png`, `14.png`), không lỗi 404 hay fallback.
   - Mở `Tới phần tóm lược` → `Hoàn thành` → `Nộp bài ngay` chuyển sang màn hình kết quả (`1/30 điểm (3%)`).
   - Bấm **`🔄 Làm lại` (`#btnRetry`)**: màn hình kết quả đóng lại, đồng hồ đặt lại `00:50:00`, câu hỏi và đáp án được xáo trộn lại, mở khóa lựa chọn và cho phép làm lại + nộp lại bình thường (`1/30 điểm (3%)`).
   - Ghi nhận UX: ở `lv1_ot1_training.html`, nút `Tiếp theo` cần bấm 1 lần để chấm/khóa câu hiện tại và bấm lần thứ 2 mới chuyển sang câu kế tiếp; sau `#btnRetry` hành vi nhấn 2 lần này dễ gây cảm giác nút bị "khựng" nếu học sinh tưởng đã chọn đáp án rồi.
3. **Luồng LV1 Testing (`lv1_ot1_testing.html`):**
   - Tải HTTP 200, đăng nhập và nộp bài ra kết quả `0/30 điểm (0%)`.
   - Bấm `🔄 Làm lại` (`#btnRetry`) hoạt động bình thường: reset thời gian, xáo trộn lại thứ tự câu hỏi, làm lại và chấm điểm `1/30 điểm (3%)` chính xác, **0 lỗi console**.
4. **Luồng LV2 (`chon_bai_LV2.html` → `lv2_gm1_training.html`):**
   - `chon_bai_LV2.html` hiển thị 2 chế độ (`TRAINING`, `TESTING`) và 7 bài (`OT1`–`OT5`, `GM1`, `GM2`).
   - Vào `lv2_gm1_training.html` tải 620 học sinh và 33 câu hỏi bình thường, `🔄 Làm lại` hoạt động ổn định, **0 lỗi console**.
   - Phát hiện lỗi hiển thị `<title>`: tab trình duyệt ghi `LV1-GM1-TRAINING` dù đang ở bài `LV2 GM1`.
   - Phát hiện điểm bất tiện nhỏ về bố cục: ở khung `862x706`, modal `Tóm lược câu hỏi` (33 câu) đẩy nút `Hoàn thành` xuống dưới mép màn hình, phải cuộn mới thấy.
5. **Luồng LV3 (`chon_bai_LV3.html` → `lv3_ot1_training.html`):**
   - `chon_bai_LV3.html` tải bình thường, nhưng khi bấm vào bài `OT1` bị **HTTP 404 Not Found** do chưa có các tệp đề LV3.

---

## 4. Đánh giá sơ bộ dự án

### Điểm mạnh
- **Trải nghiệm thân thiện với học sinh tiểu học:** Giao diện trang chủ & chọn bài sinh động, nhiều màu sắc, hiệu ứng hoạt hình; giao diện làm bài mô phỏng sát kỳ thi IC3 Spark thật (thanh tiến độ, đồng hồ đếm ngược, tóm lược câu hỏi, phóng to/thu nhỏ, toàn màn hình).
- **Hỗ trợ đa dạng kiểu tương tác:** Bao gồm cả kéo-thả/nối cặp (`match`) và click tọa độ trên ảnh (`position`), có hàm `imgWithFallback` xử lý khi thiếu ảnh.
- **Tích hợp quản lý lớp học thực tế:** Có sẵn danh sách 620 học sinh từ CSV kèm lọc nhanh theo chữ cái đầu của tên, chế độ `Testing` tự động gửi điểm khi đạt `>= 70%`, và chế độ `Training` cho phép xem lại chi tiết các câu sai.
- **Không phụ thuộc hạ tầng phức tạp:** Chỉ cần đặt lên static host (GitHub Pages, Netlify, hoặc server nội bộ phòng máy) là chạy được ngay.

### Hạn chế & lỗi phát hiện cần khắc phục ngay

1. **Cấp độ 3 (LV3) chưa có nội dung (Lỗi 404 nghiêm trọng):**
   - `chon_bai_LV3.html` đã mở công khai trên `index.html`, nhưng 10 tệp `lv3_ot1..ot5_{training,testing}.html` đều chưa tồn tại.
2. **Bài `LV2 OT2` bị trùng hoàn toàn nội dung với `LV2 OT1`:**
   - Kiểm tra so sánh cho thấy mảng `quizData` của `lv2_ot1_training.html` và `lv2_ot2_training.html` giống nhau 100% (15.550 ký tự), tương tự với `lv2_ot1_testing.html` và `lv2_ot2_testing.html` (15.548 ký tự).
3. **Sai `SERVER_CONFIG.fileName` và `<title>` do copy-paste ở nhiều bài GM:**
   - `lv1_gm1_training.html` → `fileName: "OT1_TR_LV1"` (đáng lẽ là `GM1_TR_LV1`).
   - `lv2_gm1_training.html` & `lv2_gm2_training.html` → `title` là `LV1-GM1-TRAINING` và `fileName: "OT1_TR_LV1"`.
   - `lv2_gm1_testing.html` & `lv2_gm2_testing.html` → `title` là `LV1-GM2_TESTING` và `fileName: "GM2_Test_LV1"`.
   - **Hệ quả:** Khi học sinh nộp bài LV1 GM1 hoặc LV2 GM1/GM2, dữ liệu gửi về Google Sheets sẽ bị ghi nhầm mã bài.
4. **Về ghi chú trong tệp `note` ("lỗi không làm lại được sau khi nộp bài"):**
   - Qua chạy thử thực tế ở `lv1_ot1_training.html`, `lv1_ot1_testing.html` và `lv2_gm1_training.html`, nút `🔄 Làm lại` (`#btnRetry`) vẫn hoạt động và cho phép làm lại bài.
   - Tuy nhiên phát hiện các điểm dễ gây hiểu nhầm hoặc lỗi phụ liên quan:
     - Sau khi bấm `📤 Nộp bài`, hàm `sendQuizResult()` đặt `btn.style.opacity = '0.7'`, nhưng hàm `resetSendScoreUI()` khi làm lại **không khôi phục `opacity = '1'`**.
     - Ở `lv1_ot1_training.html`, nút `Tiếp theo` lần bấm đầu tiên chỉ khóa & hiện đáp án chứ chưa chuyển câu (dễ gây hiểu nhầm là kẹt nút); ngoài ra giao diện giữa `LV1` và `LV2` có sai khác nhỏ (ví dụ lỗi chính tả `"KHO NG phải là"` ở câu 6 `lv2_gm1_training.html`).
5. **Trùng lặp mã nguồn rất lớn (24+ tệp tự chứa):**
   - Toàn bộ CSS, HTML modal, logic chấm điểm, đăng nhập, gửi điểm (~1.500–2.000 dòng/tệp) bị sao chép lặp lại trong cả 24 tệp `lv*.html` (chưa kể 3 tệp `temp*.html`).
   - Điều này gây lệch phiên bản giữa các bài: ví dụ bài `lv*_gm*` dùng thuộc tính `answer` cho câu `multiple`, trong khi bài `lv*_ot*` dùng `answers`. Về lâu dài rất khó bảo trì hoặc sửa lỗi đồng loạt.
6. **Vấn đề bảo mật & dữ liệu công khai:**
   - Mật khẩu ở `index.html` kiểm tra phía client (`"MDEyMw=="` = `0123`), có thể xem trực tiếp trong mã nguồn.
   - Danh sách 620 học sinh (`students.csv`), URL Google Apps Script và đường dẫn Google Sheets (`index.html`) đang nằm công khai trong mã tĩnh nếu đưa lên Internet công cộng.

---

## 5. Đề xuất hướng cải thiện ngắn hạn

1. **Sửa ngay dữ liệu/cấu hình sai:** Cập nhật đúng `<title>` và `SERVER_CONFIG.fileName` cho `lv1_gm1_training.html` và 4 tệp `lv2_gm*`; bổ sung bộ câu hỏi riêng cho `lv2_ot2_*` (hiện đang trùng `lv2_ot1_*`).
2. **Xử lý LV3:** Tạo bộ đề cho LV3 hoặc tạm ẩn/gắn nhãn *"Sắp ra mắt"* cho thẻ LV3 trên `index.html` để tránh học sinh bấm vào bị lỗi 404.
3. **Chuẩn hóa trải nghiệm làm lại & nộp bài:** Reset `btn.style.opacity = '1'` trong `resetSendScoreUI()`, và thống nhất luồng bấm `Tiếp theo` ở chế độ `Training` để học sinh không phải bấm 2 lần ngoài ý muốn.
4. **Tách kiến trúc dùng chung (khuyến nghị):** Tách phần giao diện + engine quiz thành 1 bộ `quiz.html` + `quiz-engine.js` + `styles.css` dùng chung, mỗi bài chỉ cần 1 tệp JSON/JS dữ liệu nhỏ (ví dụ `data/lv1_ot1.js`). Khi cần sửa lỗi hoặc đổi giao diện, chỉ phải sửa 1 nơi duy nhất.
