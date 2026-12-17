# V42 — Nhận pet, nhiệm vụ và dung hợp

Nhân vật mới không có pet, thú cưỡi hay đệ tử. Save cũ giữ vật nuôi đã có. Thú cưỡi mua tại cửa hàng của thợ rèn; mua không tự triệu hồi. Nút cưỡi và phím R tạm khóa; không vẽ thú cưỡi trong map/nông trại, trạng thái cưỡi cũ chuyển thành đi bộ nhưng giữ sở hữu/cấp.

Pet có chín hạng F/E/D/C/B/A/S/SS/SSR. Mỗi quái bị hạ có một lượt rơi pet độc lập với người ra đòn, dùng chung luồng vật phẩm nhặt/tự hút. Tỉ lệ tại may mắn 0: F10%, E5%, D2%, C1%, B0,5%, A0,25%, S0,1%, SS0,02%, SSR0,005%. Đây là các khoảng loại trừ nhau, không phải chín lượt rơi cùng lúc. Chỉ F10% và S0,1% do người dùng chỉ định; các mức trung gian là mặc định có thể cân chỉnh. May mắn nhân tỉ lệ với `1 + luck/100`, giới hạn luck0–300. Cùng hình pet có thể có phẩm chất khác nhau; chỉ số thấp hạng được giảm tương ứng.

Dung hợp: F/E/D2 con, C/B3, A4, S5, SS6, SSR8; chỉ dùng cùng hạng, có thể khác hệ. Số F/D/A/SSR do người dùng chỉ định, mức khác là mặc định. Nền F75%, E70%, D65%, C60%, B55%, A50%, S45%, SS40%, SSR35%. Đủ bộ cùng hệ +10 điểm phần trăm: A60%, S55%… Nếu trộn hệ, lấy con đầu làm hệ gốc: mỗi con bổ sung cùng hệ +1 điểm %, khác hệ +0,1 điểm %. UI tính trước khi bấm.

Thành công tạo một pet hạng kế tiếp Lv1, giữ hệ của con đầu. SSR thành công vẫn SSR, tăng bậc cường hóa thưởng sát thương10% mỗi bậc. Thất bại giữ con đầu với cấp/XP/chỉ số cũ và tiêu hao các con còn lại; đây là quy tắc mặc định, đã thông báo và hiện rõ trước thao tác. Không phí vàng thêm. Bỏ nút mua trứng ở màn dung hợp; trứng ở chợ cũ và phần thưởng khác chưa bị xóa.

Ba nhiệm vụ khởi đầu: khám phá hai map, hạ10 quái, hạ một boss. Có tiến độ, hướng dẫn, nút nhận vàng/XP và trạng thái đã nhận để không nhận trùng. Không thưởng pet miễn phí.

Kiểm tra:122 unit tests; build esbuild; browser `acquisition-v42.cjs`, `pet-fusion-v42.cjs` kiểm tra khởi tạo, mua/lưu, khóa cưỡi/phímR, nhiệm vụ và chọn4A/60%/kết quảS/lưu tải. Dùng lại asset V41 đã đạt, không đổi thiết kế kỹ năng Rồng.

Chỉ cập nhật preview Cloud. GitHub chưa cập nhật do chờ xác nhận kho đích/payload theo lần chặn trước; manifest V41 không bao gồm thay đổi V42.
