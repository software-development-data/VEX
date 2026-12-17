# V46 — Mở kỹ năng theo cấp nhân vật

Mốc chung của ba hệ (giữ tên/hình/hiệu ứng riêng): đánh thường1, đạn3, lướt5, liên đạn8, chiêu hệ12, phân thân18, diện rộng25, đại chiêu35, biến hình40. Các mốc là mặc định triển khai do người dùng chưa chỉ định số cụ thể. Đây là cấp nhân vật cần để mở, độc lập với cấp luyện kỹ năng tối đa9.

Kiểm tra ở CombatManager.castSkill trước khi trừ MP, đặt cooldown hoặc xếp hàng. Nút HUD disabled, có nhãn Lv và tooltip. Phím tắt và auto dùng cùng đường thi triển. Bộ chiêu hero echo được lọc theo cùng luật nên phân thân không dùng chiêu chưa mở. Khi tải save cũ, hủy biến hình đang bật nếu nhân vật chưa đủ Lv40; không xóa cấp luyện kỹ năng hoặc dữ liệu sở hữu.

Kiểm tra125 unit tests; browser kiểm tra cả ba tài khoản ở cấp đang lưu thực tế, trạng thái nút khớp cấp và phím bị khóa không trừ MP/đặt cooldown. Không chỉnh cấp của tài khoản thử đang được người dùng chơi. Các fixture kiểm tra cơ chế chiêu cũ dùng casterLv60 để mô phỏng đủ điều kiện mở.

## Chưa hoàn tất: nút điều khiển mới

Đã thử vẽ ảnh riêng khung di chuyển theo hero-01.png bằng image_gen. Tool trả HTTP429 usage_limit_reached; không tạo được ảnh mới. Không retry. Nút đánh, khung di chuyển, cần kéo mới chưa được tạo/tích hợp; vẫn dùng asset ảnh hiện có, không thay bằng hình pixel hoặc SVG mặc định và không gọi đây là phần đã vẽ xong.
