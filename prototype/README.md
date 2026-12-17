# Bản nền tảng Canvas 2D

Chạy `npm start` từ thư mục dự án và mở `/prototype/index.html`. Không sửa state, physics hoặc tên hàm của game chính. Đây là bản thử cơ chế nhìn từ trên xuống riêng; game chính vẫn ở `/`.

- `data.js`: map và collider, thông số kỹ năng, clip, state có thể tuần tự hóa.
- `physics.js`: hitbox chân 16 × 10, bước va chạm tối đa 4 đơn vị, tách X/Y, Y-sorting theo chân.
- `logic.js`: `Game.update(dt)`, đệ tử, quái, trạng thái one-shot, sát thương, hồi chiêu, cổng. Mọi thao tác dùng tọa độ logic 960 × 600.
- `sprites.js`: cache ba hướng down/up/right; left lật quanh pivot chân. Ô 128 × 128, pixel nguồn (64,128) tương ứng tọa độ chân `(0.5,0)` khi tính gốc dưới. 36 khung cơ bản + 3 hurt + 6 die = 45 khung/hướng. Front/back ghép Body → Outfit → Face → Hair/Hat → Weapon, cùng pivot; right tái sử dụng bộ vẽ gốc đã bake. Chưa có catalog trang bị tách lớp hoàn chỉnh; đổi bộ màu Hỏa/Thủy là phần mẫu.
- `renderer.js`: nền cache → bóng chân → vật cản/thực thể Y-sorted → VFX → số sát thương. HUD là DOM riêng. `imageSmoothingEnabled=false` khi phát sprite. Saddle offset gắn vào chân chủ và cùng hướng mount; bốn hướng được vẽ riêng/lật đúng tâm.
- `main.js`: rAF, dt giây kẹp 0.05, bàn phím, joystick pointer capture, nút cảm ứng, HUD 12.5 Hz, modal không dừng update/render.
- `storage.js`: adapter local riêng namespace, không đụng save game chính. Lưu bộ đồ, số quái đã hạ và bình hồi phục. Không phải tài khoản trực tuyến.

## Animation và tác động

Đánh .32 giây, chạm đòn .13 giây. Phép .46 giây, phóng .17 giây. Hiệu ứng được phát khi clock vượt release; bước di chuyển đầu tiên dùng phần dt dư để tốc độ màn hình không làm đạn đi khác nhau. Bị thương hủy action đang tụ; die giữ khung cuối đến khi người dùng hồi sinh. Idle không dịch toàn thân làm trượt chân. Mỗi frame được vẽ trước vào atlas, vòng lặp chỉ crop một ô.

## Kết nối backend sau

`Game.startAction`, `Game.interact`, `Game.mount` là ranh giới command. `Game.emit` tạo journal có giới hạn. Backend tương lai nhận command/sequence, xác thực quyền sở hữu/MP/cooldown/khoảng cách và trả snapshot/event; client thay adapter và reconcile. Hiện sát thương và dữ liệu do client xử lý cho bản thử, **chưa server-authoritative**, chưa xác thực tài khoản hoặc kinh tế trực tuyến. Không sử dụng localStorage làm cơ chế chống gian lận.

## Kiểm tra

`npm test`: logic cũ + frame36, va chạm, Y-sort, release ở 30/60/120 Hz, hủy đòn khi hurt, chết giữ state, cổng/đệ tử/thú cưỡi.
`node tests/browser/prototype.cjs`: bàn phím, đụng thân cây, cưỡi bốn hướng, modal vẫn chạy loop, đổi đồ, portal, đánh/phép, joystick và HUD 390 × 844.
`node scripts/export-fighter.cjs`: xuất 36 PNG trong suốt, sheet và manifest từ code. `/art/frame-review.html`: xem từng khung, onion skin, lật ngang và các mốc thời gian.

Đồ họa hiện là code art dùng kiểm thử hệ thống; không cam kết tương đương asset thương mại hoặc 60 FPS trên mọi thiết bị.
