# V41 — Đồng bộ theo nhân vật tộc Rồng

Chuẩn hình: `assets/painted/hero-01.png`, viền tối gọn, màu có tương phản, bóng cel rõ và vật liệu ít nhiễu. Nhân vật Rồng tóc vàng, chín biểu tượng/hiệu ứng kỹ năng đã duyệt, Ifrit và Zegion được giữ. Không đổi bộ kỹ năng Rồng để sửa cắt hình.

Đã tích hợp vào bản chạy:

- Chín cảnh vùng miền phục vụ 35 map; tám nhóm vật trang trí; chín loại địa hình, cầu Rồng và nền đất. Bề mặt cầu/nền được đăng ký lại theo ảnh thực tế.
- Lumier và Azur thay hai lựa chọn đệ tử còn lại: 12 tư thế người và bốn tư thế biến hình mỗi nhân vật, từng ảnh riêng. Giữ ID lưu cũ, XP, trang bị và tên người chơi đã tự đặt; không tặng đệ tử khi tạo nhân vật.
- 56 khung pet, quái và NPC; 74 ô môi trường/động vật gồm nông trại, cổng, đá dịch chuyển, thác, sói/ếch và thú cưỡi. Đá đứng cố định trên mặt đất; cổng chuyển khung có hòa ảnh.
- 18 ảnh kỹ năng riêng cho Slime/Ác Quỷ; có thông số sát thương, MP và hiệu ứng riêng. Chín ảnh kỹ năng Rồng gốc được kiểm tra giữ nguyên pixel.
- Sáu tư thế bay/tung chiêu trên không cho Rồng, ảnh riêng và điểm phát chiêu theo bàn tay. Bay vẫn tốn MP và thả nút sẽ rơi xuống.
- Tám khung giao diện và 27 biểu tượng điều hướng/trang bị/vật phẩm. Bỏ lớp nền thừa dưới nút kỹ năng gốc; sửa cơ chế từng ghi đè icon PNG bằng ảnh JPG cắt ô hoặc hình pixel.
- Ảnh tải chậm được tiếp nhận sau thời gian chờ; nhân vật được ưu tiên tải trước ảnh phụ, cache cảnh được xóa khi ảnh thật về.

## Giới hạn còn lại

Công cụ vẽ hết hạn mức ở bảy ảnh thú cưỡi. Bảy ô đó dùng lại tư thế đã vẽ cùng loài, ghi rõ trong `v41-secondary-reused.json`; chưa phải bảy chuyển động mới độc lập. Bốn bản hào quang bị vẽ kèm người đã bị loại khỏi hoạt ảnh: runtime chỉ dùng bốn ảnh tia sét rời và hòa khung, không vẽ chồng người lên nhân vật. Nguồn thử nghiệm/ảnh cũ không dùng vẫn được giữ để đối chiếu, không đồng nghĩa tất cả file nguồn đều đã thay mới.

Các JSON nguồn trong thư mục này ghi đường dẫn lúc tạo ảnh. Bản nguồn đã chép vào `assets/painted` cùng các PNG đã đăng ký; runtime atlas được ghép từ các ảnh riêng, không cắt từ ảnh tạo nhiều nhân vật chung.

## Kiểm tra

`npm test`, `npm run build`, `python scripts/audit-painted-assets.py`, `python scripts/audit-dragon-style.py`.
Browser: `companion-style-v41.cjs`, `dragon-style-v41.cjs`, `ground-v36.cjs`, `hero-races-v38.cjs`, `style-final-v41.cjs`: tải ảnh không lỗi, chín cảnh vùng miền, ba tộc, icon từng kỹ năng, cấp/trang bị đệ tử được giữ, bay tốn MP và hạ xuống, đệ tử/cầu chạm mặt đất, màn hình ngang điện thoại.

Bản này dùng preview Cloud riêng. Không cập nhật GitHub công khai trong đợt này.
