# V48 — Chiêu bật riêng của ba tộc

Thay ô chiêu hệ `lightning` (phímK, mởLv12), không thêm ô thứ9. Chưởng và biến hình cuối bộ giữ nguyên. Chiêu bật/tắt đi theo nhân vật; nút có viền sáng và nhãn Bật. Bấm lại tắt ngay cả khi cooldown còn hoặc không đủ MP. Auto chỉ bật khi chưa có, không bật/tắt liên tục.

- Quỷ — Huyết Vực: bán kính125, mỗi0,75s gây0,35 lần sức mạnh chiêu và hồi25% sát thương thực gây ra, không hồi khi không trúng quái; duy trì7MP/s.
- Rồng — Long Uy: bán kính130, gây sợ/choáng0,65s, quái ngừng di chuyển và tấn công, rung nhẹ bằng offset vẽ. Miễn nhiễm lặp1,5s; boss chỉ choáng0,18s và có3s miễn nhiễm. Duy trì5MP/s, không gây sát thương trực tiếp.
- Slime — Dịch Ăn Mòn (theo câu trả lời người dùng): bán kính135, gắn ăn mòn3s, sát thương theo thời gian0,28 sức mạnh/giây; quái ra khỏi vùng vẫn chịu phần thời gian còn lại. Duy trì6MP/s. Không thêm hồi máu/hútMP vì người dùng chọn ăn mòn.

Các trị số là mặc định thử nghiệm. Chi phí kích hoạt/cooldown ở từng bộ giữ nguyên. Ngưng hồi MP tự nhiên khi bật vùng; hồi từ pet/trang bị vẫn theo cơ chế riêng. HếtMP/chết/chuyểnmap thì vùng tắt. Phân thân đã mở chiêu có thể dùng phiên bản riêng với sức mạnh echo, không trừMP sư phụ, dừng khi hết5,5s. Đệ tử vẫn giữ bộ chiêu hiện có.

Tái dùng VFX ảnh đã có cho vùng và offset rung cho sợ; không tạo pixel particles/ảnh mới. Asset vẽ mới vẫn chờ hết hạn mức image_gen.

Kiểm tra129 unit tests: sát thương/hút máu theo phạm vi, không hồi khi rỗng, khống chế/boss cooldown, ăn mòn ngoài vùng/hết hạn, tắt khi chết/chuyểnmap/hếtMP/echo hết hạn. Browser racial-aura-v48 trên server và dữ liệu tạm riêng: ba nhân vậtLv12, bật/tắt ngay trong cooldown, MP giảm, tên/hiệu ứng đúng và không lỗi JS. Không sửa tiến trình tài khoản thử thật.
