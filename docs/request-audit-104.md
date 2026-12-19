# Đối chiếu yêu cầu đến V104

Đây là đối chiếu mã và các luồng đã kiểm tra, không phải xác nhận toàn bộ game đã hoàn tất. “Có” nghĩa là có đường sử dụng và mã xử lý; chất lượng hình ảnh vẫn cần đánh giá trực tiếp khi chơi.

## Các phần đã có đường sử dụng

| Yêu cầu trong hội thoại | Hiện trạng và nơi kiểm chứng |
|---|---|
| Giữ nút đánh/di chuyển; chỉ hiện năm kỹ năng, tự gán kỹ năng và phím | Có: `skillLoadout82.js`, `heroSkillUnlocks.js`; artwork nút đánh không thay đổi trong V104. |
| Auto và đổi mục tiêu riêng; chọn mục tiêu có mũi tên | Có: `itemActions.js`, `renderer.js`, `combat.js`. |
| Minimap có màu phân biệt nhân vật/quái/boss/NPC, tên map ở trong khung | Có: `minimap101.js`, `radar101.css`; các điểm phản ánh thế giới cục bộ. Không xác nhận vị trí người chơi khác qua mạng. |
| Bấm điểm/map để dịch chuyển, đầu/cuối map đi được | Có: `mapPanel88.js`, `mapTraversal.js`; có giới hạn cấp/tiến độ, không phải mọi map mở ngay Lv.1. |
| Nhận nhiệm vụ qua khung HUD, NPC trưởng làng có lựa chọn | Có: `npcInteraction102.js`, `questJournal102.js`; 100 nhiệm vụ gồm chuỗi địa phương, không phải 100 nhiệm vụ mới ở V104. |
| Lên cấp tăng chỉ số riêng với cộng tiềm năng, mỗi nhánh 99 | Có: `progressionBalance102.js`, `heroProgression.js`, `state.js`; giữ các trần đã yêu cầu. |
| Quái có cấp riêng, loài khác chỉ số, EXP theo chênh lệch cấp | Có: `bossBalance.js`, `combat.js`; kiểm tra Lv.1–120 và phần thưởng theo người kết liễu. |
| Đồ rơi khi hạ quái, thu nhặt không nhận trùng | Có: `lootEconomy.js`, `combat.js`, `petProgression.js`. V104 sửa thêm đường tạo đồ khi đối tượng thế giới thiếu metadata map. |
| Áo/nón/vũ khí/giày/hai trang sức, pet tách riêng | Có sáu ô đồ: `equipmentSystem.js`, `inventoryPanel68.js`; pet có hệ thống riêng. |
| +9, đá cấp cao tăng may mắn, thất bại từ +4 giảm một cấp | Có: `equipmentSystem.js`, `equipment62.test.mjs`. |
| Dung hợp đồ không lấy đồ đã cường hóa làm nguyên liệu; thao tác nhanh | Có: `equipmentSystem.js`; đồ chính được giữ khi thất bại. |
| Dung hợp pet nhanh, số lượng theo độ hiếm | Có: `petFusion.js`; bảo vệ pet đang dùng/giữ vườn/đã luyện trong chọn nhanh. |
| Nhân vật và hành trang chung trang, chọn sư phụ/đệ tử | Có: `ui.js`, `panelLayout98.js`; màn nhỏ dùng chuyển vùng để không ép hai cột. |
| Hòm thư, bảng xếp hạng riêng; danh hiệu trong nhân vật; top khác nhau | Có: `community.js`, `rankVisual69.js`, `ui.js`; biểu tượng theo loại bảng và hạng. |
| Tự nhận thưởng offline khi vào game, không nhận hai lần | Có: `server/progression.mjs`, `offline81.test.mjs`; tối đa 12 giờ như quy tắc hiện hành. |
| Cài đặt tự dùng HP/MP, đổi vật phẩm, tự mua khi bật | Có: `autoRecovery95.js`, `gameSettings90.js`. V104 bổ sung nông sản vào bộ chọn, trước khi tự mua bình. |
| Nông sản gán ô nhanh, dùng đúng ảnh/số lượng và giữ sau tải lại | Hoàn thiện V104: `recoveryItems104.js`, `itemActions.js`, `inventoryPanel68.js`, `recovery104.cjs`. V103 mới dùng trong túi. |
| Nông sản/quả thu hoạch cho pet ăn | Nông sản có ở V103; V104 thêm quả quỷ thủ công và công tắc cho phép người làm vườn dùng quả khi hết nông sản. |
| Người làm vườn tự gieo/chăm/thu hoạch/trồng lại/cho pet ăn | Có: `gardener.js`, `farmPanels.js`; dùng hạt/thức ăn thật, tôn trọng thời gian lớn và nghỉ cho ăn. Mở sau một lần gieo và một lần hái cây quỷ. |
| Đệ tử lớn dần, có bộ động tác theo giai đoạn và tự đánh | Có nền tảng: `visualScale70.js`, `companionAction71.js`, `companionAction72.js`, `actorAbilities.js`/hệ kỹ năng; chỉ kiểm chứng các trạng thái trong bài kiểm tra, chưa bảo đảm mọi tổ hợp hình thể đều đẹp. |
| Đánh trên không thẳng người, bay tiêu MP theo thời gian | Có: `uprightCombat87.js`, hệ flight; bài kiểm tra nhiều tần số cập nhật. |
| Các chức năng hay dùng ra HUD, phần dư trong Menu | Có: `featureDock103.js`; 8/4/2 lối tắt tùy chỗ trống, không tạo nút trùng, kiểm tra sáu cỡ màn hình. |

## Phần chưa được coi là hoàn tất

1. **Vẽ đồng bộ toàn bộ asset:** chưa xong. V103 thay một bộ khung bị vệt xám; việc đó không đồng nghĩa mọi icon, vật phẩm, hiệu ứng, nhân vật và nền đều đã vẽ lại.
2. **Bộ cảnh riêng đầy đủ cho 34 tỉnh:** còn thiếu. Hiện nhiều tỉnh dùng chung chín bộ nền vùng trong `paintedEnvironment.js`. Tên địa danh và nhiệm vụ địa phương đã có nhưng không thay thế bộ hình riêng của mỗi tỉnh.
3. **Mọi tổ hợp chuyển động ba phái/đệ tử:** có các sửa và bộ kiểm tra, nhưng chưa kiểm tra trực quan toàn bộ tổ hợp cấp, hóa hình, trang bị và bay trong phiên chơi dài; không nên gọi là hết giật/nháy ở mọi máy.
4. **Thú cưỡi hoạt động:** vẫn bị khóa bởi `MOUNTS_LOCKED=true`. Mua/chăm/giữ đồ đã có không đồng nghĩa hiện cưỡi được. V104 không tự đổi quy tắc này.
5. **Cân bằng dài hạn:** đã thay công thức và có kiểm tra định lượng; chưa có dữ liệu chơi dài hạn để khẳng định mọi boss, kỹ năng, EXP và kinh tế đều cân bằng.

## Thay đổi và kiểm tra V104

- Dùng chung danh mục vật phẩm hồi phục cho gán ô, ảnh, số lượng, kéo thả và tự hồi phục; nông sản hồi sai loại chỉ số không được chọn tự động.
- Có lựa chọn thủ công cho pet ăn quả quỷ; tự dùng quả cho pet là công tắc riêng, mặc định tắt.
- Menu vật phẩm được giới hạn chiều cao/vị trí để không tràn màn hình điện thoại.
- 270 kiểm tra Node đạt; trình duyệt kiểm tra gán/dùng nông sản, ăn quả, lưu sau tải lại ở desktop và điện thoại. Các kiểm tra bố cục và người làm vườn được chạy lại.
