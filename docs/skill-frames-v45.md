# V45 — Khung kỹ năng và phân biệt bộ chiêu

Sửa CSS: rule cũ `#hud-overlay .skills-dock .sk-btn .sk-ico` ghi đè nền khung của Slime/Ác Quỷ thành transparent. Rule mới đủ specificity và ưu tiên để dùng khung PNG đã vẽ. Mọi icon nằm trong kích thước nút với object-fit contain; icon Rồng giữ nguyên ảnh/khung gốc, thêm3px đệm tránh sát mép; icon hai hệ khác6px và khung riêng. Không sửa ảnh hay thiết kế kỹ năng Rồng.

Người dùng làm rõ phần bị cắt là ô kỹ năng, không phải thân nhân vật: không thay camera, hình nhân vật hay va chạm.

Giữ bộ Rồng gốc. Slime có5 tia nước làm chậm thay3 tia; mỗi tia giảm sức mạnh để cân bằng. Ác Quỷ có1 ma trảo lớn mạnh và1 ảnh ma, thay3 vệt/hai ảnh. Các khác biệt đã có vẫn giữ: Slime xoáy hút/hồi MP, Ác Quỷ pháp ấn không hút và xiềng hút máu; MP, hồi chiêu, biểu tượng và tên riêng. Tooltip/aria-label ghi đúng tên theo hệ.

Kiểm tra:123 unit tests, build; browser skill-frames-v45 kiểm tra9 ảnh/hệ ở1280x720,390x844,844x390: tải đủ, đúng file từng hệ, khung PNG có hiệu lực, ảnh có đệm và nằm trọn ô. Đã xem ảnh game Rồng/Slime sau sửa.
