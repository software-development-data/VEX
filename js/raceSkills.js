// Stable skill IDs preserve hotkeys, mastery and saved data. Dragon keeps its original kit.
const kits={
 dragon:{clones:{name:"Long Bạo Chấn",mp:40,cd:12,power:1.5,desc:"Bộc phát long lực quanh người, sát thương lan và đẩy lùi quái; không tạo phân thân."}},
 slime:{
  basic:{name:'Dịch quyền',mp:0,cd:.36,power:.92,desc:'Đấm bằng linh dịch; đòn thứ ba hồi MP.'},
  fireball:{name:'Chưởng Linh Dịch',mp:12,cd:1.1,power:.9,aoe:46,desc:'Phóng cầu dịch xanh nổ lan trong vùng rộng.'},
  icelance:{name:'Thủy liên đạn',mp:16,cd:2.2,power:.65,shots:5,slow:4,desc:'Năm tia nước xuyên mục tiêu, làm chậm trong 4 giây.'},
  lightning:{name:'Dịch Ăn Mòn',mp:26,cd:3.8,power:.8,desc:'Bật/tắt dịch ăn mòn quanh người; quái nhiễm chịu sát thương thêm 3 giây. Duy trì 6 MP/s.'},
  clones:{name:'Tách thể',mp:38,cd:13,desc:'Tách hai bản sao trong 5,5 giây, dùng kỹ năng đã mở.'},
  dash:{name:'Trượt dịch',mp:8,cd:1.6,distance:118,invuln:.4,desc:'Lướt xa bằng linh dịch, miễn nhiễm 0,4 giây.'},
  meteor:{name:'Mưa axit',mp:50,cd:9,power:.8,count:8,desc:'Tám đợt dịch rơi càn quét phía trước.'},
  blackhole:{name:'Nuốt chửng',mp:58,cd:12,power:.85,pull:1.2,mpGain:2,desc:'Xoáy nước hút quái; mỗi nhịp trúng mục tiêu hồi 2 MP.'},
  awaken:{name:'Chân thể Slime',mp:0,cd:28,desc:'Thức tỉnh dạng Slime trong 20 giây và hồi đầy MP.'}
 },
 demon:{
  basic:{name:'Ma quyền',mp:0,cd:.36,power:1.2,desc:'Quyền cận chiến mạnh; đòn thứ ba hồi MP.'},
  fireball:{name:'Chưởng Hỏa Ngục',mp:18,cd:1.6,power:1.18,aoe:30,desc:'Đạn hỏa ngục mạnh, vùng nổ gọn.'},
  icelance:{name:'Ma trảo',mp:20,cd:2.3,power:2.2,shots:1,slow:0,desc:'Một ma trảo lớn xuyên mục tiêu, sát thương tập trung.'},
  lightning:{name:'Huyết Vực',mp:30,cd:4.2,power:1.12,desc:'Bật/tắt huyết vực quanh người, gây sát thương và hút 25% máu thực gây ra. Duy trì 7 MP/s.'},
  clones:{name:'Huyết Liên',mp:44,cd:14,power:1.1,desc:'Liên kết tối đa ba kẻ địch, gây sát thương và hút 30% máu thực gây ra.'},
  dash:{name:'Ảnh bộ',mp:12,cd:2.1,distance:106,invuln:.65,desc:'Dịch chuyển bằng bóng tối, miễn nhiễm 0,65 giây.'},
  meteor:{name:'Trụ hỏa ngục',mp:60,cd:10,power:1.45,count:3,desc:'Ba trụ hỏa ngục gây sát thương lớn phía trước.'},
  blackhole:{name:'Ấn hắc ngục',mp:65,cd:12,power:1.3,pull:0,duration:3.2,desc:'Pháp ấn gây sát thương theo nhịp, không hút mục tiêu.'},
  awaken:{name:'Thức tỉnh Ác Quỷ',mp:0,cd:28,desc:'Thức tỉnh dạng Ác Quỷ trong 20 giây và hồi đầy MP.'}
 }
};
export function heroSkill(base,race='dragon'){return base&&kits[race]?.[base.id]?{...base,...kits[race][base.id]}:base;}
export function heroSkillArt(id,race='dragon'){if(id==='lightning'||id==='clones'&&race!=='slime')return 'racial-'+race+'-'+id;return race==='dragon'?id:kits[race]?race+'-'+id:id;}
