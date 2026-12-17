# V49–V50 — Hóa Rồng ×2 và luồng tài khoản gọn

## Hóa Rồng

Giữ mởLv40, thời gian20s. Tộc Rồng tăng đúng2 lần công vật lý, công phép và phòng thủ sau khi tính trang bị/pet/thưởng. Không nhân máu hoặc MP tối đa, không nhân chồng mỗi lần tính lại, lưu/tải hay tái kích hoạt. Hết thời gian thì tính lại từ chỉ số gốc. Slime và Quỷ giữ buff biến hình cũ. HUD/tooltip/log ghi x2, kỹ năng mới tung trong dạng Rồng dùng công phép đã tăng.

Kiểm tra132 unit tests, có ba kiểm tra mới cho hệ số chính xác với pet/trang bị, damage đạn, lưu/tải, hết20s và không tác động biến hình hai tộc còn lại. Browser dragon-buff-v49 trên dữ liệu tạmLv40: biến hình thật, nhãnx2, tự trở về người sau20s.

## Đăng nhập, đăng ký, tạo nhân vật

Màn đăng nhập và đăng ký riêng theo trạng thái giao diện; không thấy form tạo nhân vật phía sau khi chưa đăng nhập. Giữ3 nút chơi thử một lần bấm ở màn đăng nhập. Tài khoản thường sau khi đăng ký tự đăng nhập rồi sang tạo nhân vật; mã khôi phục hiển thị một lần ở bảng thông báo riêng và người dùng có thể xác nhận đã lưu. Không cần nhập lại mật khẩu mới đăng ký.

Tạo nhân vật chỉ còn chọn tộc, hình nhân vật đang chọn và tên. Xóa các thẻ học phái có hình kỹ năng cùng phần xem trước cấp/phụ kiện; tộc quyết định preset học phái tương ứng. Tên bắt buộc, tối đa18 ký tự, tên được cập nhật dưới hình. Bản lưu đã có hiển thị tên/tiếp tục, ẩn form tạo mới. Tài khoản đã đăng nhập chỉ hiện danh tính/đăng xuất ở header, không chèn3 lựa chọn demo vào màn tạo.

Browser entry-flow-v50: đăng nhập/đăng ký tách, tự chuyển sau đăng ký, không còn skill ở tạo nhân vật, chọnSlime/nhập tên, xem ảnh rõ, layout desktop/mobile, lưu máy chủ đúng tên/tộc, đăng xuất ẩn lại form. Dữ liệu test tạm không sửa các tài khoản người dùng.

## Ảnh mới

Chưa tạo asset mới. Thông báo image_gen429 gần nhất ghi `resets_at=1797148727`, tương ứng07:58:47UTC /14:58:47 Việt Nam ngày13/12/2026. Đây là mốc mở lại dự kiến từ tool, chưa phải xác nhận hạn mức đã hồi. Không retry trước mốc đó.
