# V44 — Chơi thử một lần bấm

Ba nút Chơi thử Rồng / Slime / Ác Quỷ hiện ở cửa sổ đăng nhập và phần tài khoản. Bấm nút tạo phiên đăng nhập HttpOnly qua POST `/api/demo-login`, tải đúng nhân vật tài khoản thử rồi tự vào game sau khi tải ảnh. Không yêu cầu nhập tên/mật khẩu, không cần bấm Tiếp tục thêm lần nữa. Tài khoản riêng vẫn đăng nhập/đăng ký bình thường.

API chỉ cho chọn một trong ba race được seed ở file cấu hình riêng `test-accounts-v43.json` trong thư mục dữ liệu máy chủ. Không đưa mật khẩu hay mã khôi phục vào trình duyệt. Không nhận username tùy ý để truy cập tài khoản thường. Các nút dùng chung ba tài khoản thử đã tạo; tiến trình mỗi hệ vẫn lưu trên tài khoản đó. Endpoint áp dụng kiểm tra Origin và giới hạn tần suất như đăng nhập thường.

Kiểm tra:122 unit/API tests; browser demo-click-v44 xác nhận mỗi hệ chỉ cần một lần bấm, tạo phiên thật, tự vào đúng hệ mà không nhập mật khẩu và không lỗi JavaScript. Preview HTTP3000 đã phản hồi200.
