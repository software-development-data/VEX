# V43 — Bắt buộc tài khoản

Đăng nhập/đăng ký trước khi vào game. Khi kiểm tra phiên chưa xong hoặc không kết nối được máy chủ, không mở nút vào game. Mỗi lần bắt đầu/tải nhân vật kiểm tra lại phiên; nếu hết phiên, quay về màn đầu. Đăng ký cấp mã khôi phục một lần và yêu cầu đăng nhập sau đó. Không còn chế độ khách vào game.

Sau đăng nhập, tải nhân vật từ máy chủ theo đúng tài khoản trước khi dựng màn hình tạo/tiếp tục. Đăng xuất xóa bản lưu hiện hành trên trình duyệt, không mang nhân vật sang tài khoản khác. Bản lưu khách trước đó được giữ ở khóa backup riêng, không dùng làm nhân vật của tài khoản mới.

Sửa API lưu nhân vật để nhận trường `playerName` thật của game, đồng thời tương thích `name` cũ. API lấy/lưu nhân vật vẫn yêu cầu phiên HttpOnly; mật khẩu vẫn dùng scrypt. Đây vẫn là backend thử nghiệm, chưa là máy chủ chiến đấu authoritative.

Ba tài khoản thử được cấp bằng API đăng ký/lưu: mỗi hệ Dragon/Slime/Demon một nhân vật mới Lv1, không pet/thú cưỡi/đệ tử. Thông tin đăng nhập và mã khôi phục chỉ nằm ngoài repo tại kho dữ liệu riêng; không nhúng mật khẩu vào frontend hay tài liệu công khai. Không tạo lại/ghi đè tài khoản đã seed khi chạy lại bước cấp tài khoản.

Kiểm tra:122 unit/API tests, gồm lưu cấu trúc nhân vật thật; browser accounts-v43 kiểm tra khóa khách, đăng nhập cả ba tài khoản, đúng hệ, không đệ tử tặng sẵn, tải lại giữ phiên và cách ly tài khoản.

GitHub Pages tĩnh không có API tài khoản nên không dùng được luồng đăng nhập này nếu không có backend riêng. Bản hiện tại chạy bằng private Cloud preview.
