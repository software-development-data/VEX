# V51 — Nông trại, một nhân vật và nhịp tiến trình

## Tài khoản

Đăng ký xong quay về Đăng nhập và hiển thị mã khôi phục; không tự đăng nhập nữa. Đăng nhập lần đầu tạo nhân vật một lần (tộc/tên); các lần sau tự vào nhân vật đã có. Backend giữ một characterId và từ chối ghi đè bằng tên/tộc/ID nhân vật khác (409). Nút xóa bản lưu được đổi thành tải lại, không tạo lại nhân vật. Giữ dữ liệu các tài khoản đang có; không xóa pet, đồ hay cấp cũ. Lỗi hết phiên khi lưu đưa người chơi về đăng nhập thay vì im lặng tiếp tục.

## Trang Trại (map riêng thứ35)

Rương riêng theo nhân vật: gửi/rút vàng, đá, bình HP/MP, linh thảo, hạt giống, quả quỷ, cuộn EXP và trang bị nhặt được. Chuyển nguyên số lượng, không sao chép; chỉ dùng ở map trại. Có ảnh rương ở mặt đất và tương tácE.

Thả tối đa2 pet, thu về túi để xuất chiến/dung hợp. Pet ở trại nhận360XP/giờ, tính thời gian vắng mặt tối đa8h/đợt; XP chỉ vào pet được thả và vẫn chặnLv9. Pet giữ trại không đi theo/đánh quái. Có tỉ lệ đuổi sâu và bắt trộm, tăng theo cấp/đặc tính giữ vườn. Tỉ lệ cơ sở20%/pet, mỗi cấp thêm2,5 điểm%, đặc tính farmGuard thêm15 điểm%; tổng tối đa95%. Giới hạn thử phòng thủ5phút/lượt, tiền phạt giảm xuống40 để tránh nút thử sinh vàng vô hạn. Chăm sóc trả phí hiện có vẫn giữ riêng.

Cây Quỷ tự mọc, không trồng/mua hạt. Mỗi lần hái nhận1 quả và1 XP cho cây; mọc lại30giây. Mốc chuyển cấp:1→2:99,2→3:999,3→4:999,4→5:9999,5→6:99999,6→7:999999,7→8:9999999,8→9:99999999 lượt/XP của cấp đó. Bốn mốc đầu theo yêu cầu, phần sau là mặc định tăng dần. Không có nút cộngXP/nâng cấp trực tiếp.

Bản vẽ chỉ mở trần kế tiếp, không choXP. Nếu đã đủ lượt thì tự lên ngay khi trần được mở; chưa đủ thì tiếp tục hái. GiáLv2:1000, Lv3:10000,…Lv9:10tỷ vàng (giá mặc định tăng10lần/cấp). Quả mang cấp lúc hái, hồi10%×cấp HP và MP, tối đa90% ởLv9, không hồi quá trần và không dùng để hồi sinh. Quả dùng trong hành trang/Trang Bị và gửi rương được.

## Pet và dung hợp

Trong giao diệnPet có hai trang con: Danh sách pet / Dung hợp. Trang danh sách không trộn bảng/chọn dung hợp; trang dung hợp không có nút xuất chiến. Giữ luật số lượng, hệ và xác suất đã thống nhất. Pet đang giữ vườn không bị tiêu hao khi dung hợp; phải thu về trước.

## Cân bằng đồ rơi / XP / boss

Bỏ hệ số thử nghiệmXP×30, hiện×1. Nhu cầuXP=`floor(110*level^2.6*(1+level/80)^0.8)`; đệ tử vẫn cần4lần đườngXP sư phụ+120, pet vẫn khó hơn. Đệ tử nhận100%XP của quái, sư phụ30%; số nguyên làm tròn xuống.

Tỉ lệ pet tại may mắn0: F0,5%, E0,2%, D0,1%, C0,05%, B0,025%, A0,01%, S0,002%, SS0,0005%, SSR0,0001%; tổng0,8876%. May mắn vẫn tác động theo quy tắc trước. Bỏ trứng petA giá rẻ trong sạpNPC và các listingNPC cũ; listing người chơi giữ lại.

Quái thường:35%rơi vàng (lượng18% của giá trị cũ),2,5%đá,0,05%kim cương1viên,0,4%trang bị,0,3%cuộnEXP. Boss:80%vàng,30%đá,3%kim cương1viên,12%trang bị,6%cuộnEXP,8%ngọc nhiệm vụ nếu chưa có. Các lượt độc lập nên quái có thể không rơi gì. Vex→SuperVex vẫn có thưởng đệ tử theo cơ chế săn riêng.

Trang bị rơi có ô mặc, cấp theo map và phẩm chất; có thể mặc/tháo trong Trang Bị hoặc gửi rương. Găng tăng công/phép, áo tăng thủ, băng tăngHP, nhẫn tăngXP. Thưởng EXP từ pet đang theo, nhẫn và cuộn được cộng thực khi nhậnXP. Cuộn+25% trong15phút; dùng thêm chỉ nối thời gian, không nhân chồng phần trăm.

Boss thường tăngHP/công và thayXP theo cấp tối thiểu/thông số gốc của từng map. Vex nền12000HP, Super36000HP, tiếp tục nhân theo map; công/XP cũng theo map. Chuyển dữ liệu encounter cũ giữ phần trămHP còn lại. Giữ3encounter, vị trí an toàn và thời gian hồi trước đó. Đây là cân bằng thử nghiệm có thể chỉnh tiếp; máy chủ chiến đấu vẫn là mô hình test nhận báo cáo từ client.

## Kiểm tra và ảnh

141 unit/API tests: một nhân vật, giảmdrop/emptydrop, đườngXP, boss đa dạng,99lượt+trần blueprint, quả hồi phục,2pet+XP/giữ cây, rương không nhân đồ, mặc đồ/cuộnEXP, pet trại không bị dung hợp. Browser farm-economy-v51 trên dữ liệu tạm: đăng ký→đăng nhập, chặn đổi nhân vật, cây/blueprint,2pet, rương vàng/stack/gear, nhẫn/cuộnEXP, tách trangPet, lưu máy chủ và mobile. Browser demo-click-v44 xác nhận3nút thử vẫn vào được sau cập nhật máy chủ. Build và diff-check qua.

Dùng lại ảnh rương/cây trồng và UI đã có. Chưa vẽ asset Cây Quỷ/blueprint/quả mới do hạn mức ảnh; không nhận là đã tạo bộ ảnh mới. Preview HTTP3000 đã trả200, linkCloud vẫn riêng theo tài khoản; không xuất bản GitHub khi xác nhận kho/payload trước đó còn chờ.
