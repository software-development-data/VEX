import{useCrop103,CROP_USES103}from'./cropUse103.js';
import{normalizeItemIcons91}from'./itemGeometry91.js';
import{stoneArtwork86,herbArtwork86}from'./materialArtwork86.js';
import {equipBestGear,gearName,GEAR_COLORS} from './equipmentSystem.js';
import {HERBS} from './data/items.js';
import {equipHeroGear,unequipHeroGear,consumeXpScroll} from './lootEconomy.js';
import {useRecoveryItem} from './itemActions.js';
import {saveState,recalcVitality,addLog} from './state.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderInventory68(ui,body,s,world){
 const root=document.createElement('section');root.className='inventory68 hero-bag';
 const refresh=message=>{if(message)addLog(s,message);recalcVitality(s,false);saveState(s);ui.renderModal(s,world);};
 const items=[];const add=(name,image,count,group,attrs='',desc='',color='')=>items.push({name,image,count,group,attrs,desc,color});
 for(const g of s.gearBag)add(gearName(g),'equip-'+g.slot+'.png',1,'gear',`data-equip-hero="${g.uid}"`,'Yêu cầu Lv.'+(g.level||1)+' · Chọn để mặc hoặc vứt bỏ',GEAR_COLORS[g.rarity]);
 add('Bình HP','loot-hp.png',s.inventory.potionsHp,'recovery','data-use-potion="Hp"','Hồi 50% HP. Có thể gán vào ô dùng nhanh.');
 add('Bình MP','loot-mp.png',s.inventory.potionsMp,'recovery','data-use-potion="Mp"','Hồi 50% MP. Có thể gán vào ô dùng nhanh.');
 add('Cuộn EXP','item-xp-scroll.png',s.inventory.xpScrolls,'recovery','id="use-xp-scroll"','Tăng 25% kinh nghiệm trong 15 phút.');
 for(const [lv,n]of Object.entries(s.inventory.devilFruit||{}))if(n>0)add('Quả quỷ Lv.'+lv,'devil-fruit.png',n,'recovery',`data-fruit="${lv}"`,'Hồi '+(Number(lv)*10)+'% HP và MP.');
 add('Đá cường hóa Lv.1',stoneArtwork86(1),s.inventory.stones,'material','','Dùng tại Lò rèn; ghép 3 viên để lên cấp đá.');
 for(const[lv,n]of Object.entries(s.inventory.stoneTiers||{}))if(n>0)add('Đá cường hóa Lv.'+lv,stoneArtwork86(lv),n,'material','','Đá cấp cao tăng cơ hội cường hóa thành công.');
 for(const[id,n]of Object.entries(s.inventory.herbs||{}))if(n>0)add(HERBS[id]?.name||id,herbArtwork86(id),n,'recovery',`data-crop103="${id}"`,'Nông sản: hồi '+Math.round(CROP_USES103[id].hp*100)+'% HP / '+Math.round(CROP_USES103[id].mp*100)+'% MP hoặc cho pet ăn +'+CROP_USES103[id].petXp+' EXP.');
 for(const[id,n]of Object.entries(s.inventory.seeds||{}))if(n>0)add('Hạt '+(HERBS[id]?.name||id),herbArtwork86(id,true),n,'material','','Dùng gieo trồng tại Trang Trại.');
 const filter=['all','gear','recovery','material'].includes(ui.bagFilter68)?ui.bagFilter68:'all';
 root.innerHTML=`<header class="inventory68-head"><div><small>KHO VẬT PHẨM</small><h3>Hành trang</h3><p>${s.gearBag.length} trang bị · ${s.gold.toLocaleString()} vàng</p></div>${ui.activeModal==='inventory'?'<button class="btn-sm" id="bag-open-equipment68">Trang bị</button>':''}<button class="btn-sm primary" id="bag-quick-equip62">Mặc nhanh</button></header><nav class="inventory68-tabs" aria-label="Lọc hành trang">${[['all','Tất cả'],['gear','Trang bị'],['recovery','Hồi phục'],['material','Nguyên liệu']].map(([id,label])=>`<button class="btn-chip ${id===filter?'active':''}" data-bag-filter="${id}">${label}</button>`).join('')}</nav><div class="inventory68-layout"><div><div class="inventory68-grid">${items.filter(x=>filter==='all'||filter===x.group).map((x,i)=>`<button class="inventory68-item" aria-pressed="false" ${x.attrs} data-bag-inspect="${items.indexOf(x)}" title="${esc(x.name+' · '+x.desc)}" ${x.color?`style="--rarity:${x.color}"`:''}><img src="assets/painted/${x.image}" alt=""><span>${esc(x.name)}</span><b>×${x.count||0}</b></button>`).join('')||'<p class="inventory68-empty">Chưa có vật phẩm thuộc nhóm này.</p>'}</div><h4>Trang bị đang mặc</h4><div class="inventory68-worn">${Object.values(s.wornGear||{}).filter(Boolean).map(g=>`<button class="btn-sm" data-unequip-hero="${g.slot}"><img src="assets/painted/equip-${g.slot}.png" alt="">${esc(gearName(g))}<small>Chọn để tháo</small></button>`).join('')||'<p>Chưa mặc trang bị nhặt được.</p>'}</div></div><aside class="inventory68-detail"><img id="bag-detail-image68" src="assets/painted/feature93-inventory.png" alt=""><h4 id="bag-detail-title68">Thông tin vật phẩm</h4><p id="bag-detail-text68">Trỏ hoặc chọn một ô để xem. Bình và quả có thể kéo vào ô dùng nhanh; trang bị có thể kéo vào nhân vật.</p><small>${(s.xpBoostUntil||0)>Date.now()?'EXP +25% còn '+Math.ceil((s.xpBoostUntil-Date.now())/60000)+' phút':'Chưa dùng cuộn tăng EXP'}</small></aside></div>`;
 body.append(root);
 root.querySelectorAll('[data-bag-filter]').forEach(b=>b.onclick=()=>{ui.bagFilter68=b.dataset.bagFilter;ui.renderModal(s,world);});
 const inspect=b=>{root.querySelectorAll('.inventory68-item').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));const x=items[Number(b.dataset.bagInspect)];if(!x)return;root.querySelector('#bag-detail-image68').src='assets/painted/'+x.image;root.querySelector('#bag-detail-title68').textContent=x.name;root.querySelector('#bag-detail-text68').textContent=x.desc+' · Số lượng '+(x.count||0);normalizeItemIcons91(root);};
 root.querySelectorAll('[data-bag-inspect]').forEach(b=>{b.onmouseenter=()=>inspect(b);b.onfocus=()=>inspect(b);if(!b.matches('[data-equip-hero],[data-use-potion],[data-fruit],#use-xp-scroll'))b.onclick=()=>inspect(b);});
 root.querySelector('#bag-open-equipment68')?.addEventListener('click',()=>ui.openModal('equipment',s,world));
 root.querySelector('#bag-quick-equip62').onclick=()=>refresh('Đã mặc nhanh '+equipBestGear(s)+' món.');
 root.querySelectorAll('[data-use-potion]').forEach(b=>b.onclick=()=>{if(useRecoveryItem(s,'potions'+b.dataset.usePotion))refresh();});
 root.querySelector('#use-xp-scroll')?.addEventListener('click',()=>refresh(consumeXpScroll(s)?'Đã dùng cuộn EXP.':'Chưa có cuộn EXP.'));
 root.querySelectorAll('[data-fruit]').forEach(b=>b.onclick=()=>{if(useRecoveryItem(s,'fruit:'+b.dataset.fruit))refresh();});
 root.querySelectorAll('[data-equip-hero]').forEach(b=>b.onclick=()=>{const ok=equipHeroGear(s,b.dataset.equipHero);refresh(ok?'Đã mặc trang bị.':'Chưa đủ cấp để mặc trang bị này.');});
 root.querySelectorAll('[data-unequip-hero]').forEach(b=>b.onclick=()=>{unequipHeroGear(s,b.dataset.unequipHero);refresh();});
 root.querySelectorAll('[data-crop103]').forEach(b=>b.onclick=()=>{inspect(b);const id=b.dataset.crop103,aside=root.querySelector('.inventory68-detail');aside.querySelector('.crop103-actions')?.remove();const actions=document.createElement('div');actions.className='crop103-actions';const eligible=(s.pets||[]).filter(p=>(p.level||1)<9);actions.innerHTML=`<button class="btn-sm primary" data-crop-hero103>Dùng cho sư phụ</button><select aria-label="Pet nhận nông sản">${eligible.map(p=>`<option value="${esc(p.uid)}">${esc(p.name)} · Lv.${p.level||1}</option>`).join('')||'<option>Chưa có pet cần EXP</option>'}</select><button class="btn-sm" data-crop-pet103 ${eligible.length?'':'disabled'}>Cho pet ăn</button>`;aside.append(actions);actions.querySelector('[data-crop-hero103]').onclick=()=>refresh(useCrop103(s,id)?'Đã dùng nông sản hồi phục HP/MP.':'HP/MP tương ứng đã đầy hoặc không còn vật phẩm.');actions.querySelector('[data-crop-pet103]').onclick=()=>refresh(useCrop103(s,id,actions.querySelector('select').value)?'Đã cho pet ăn nông sản.':'Không thể cho pet ăn.');});

}
