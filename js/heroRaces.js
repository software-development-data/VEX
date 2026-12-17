export const HERO_RACES=Object.freeze({
 dragon:{id:'dragon',name:'Tộc Rồng',title:'Long duệ',description:'Chiến binh tóc vàng · thức tỉnh thành rồng.',form:'dragon',awakening:'Hóa Rồng',portrait:'portrait.png'},
 slime:{id:'slime',name:'Tộc Slime',title:'Linh dịch',description:'Dáng người xanh ngọc · thức tỉnh thành slime.',form:'slime-awakened',awakening:'Chân Thể Slime',portrait:'hero-slime-portrait.png'},
 demon:{id:'demon',name:'Tộc Ác Quỷ',title:'Ma duệ',description:'Giáp tay và sừng đen · thức tỉnh ma lực.',form:'demon-awakened',awakening:'Thức Tỉnh Ác Quỷ',portrait:'hero-demon-portrait.png'}
});
export function heroRace(value){return HERO_RACES[typeof value==='string'?value:value?.heroRace]||HERO_RACES.dragon;}
