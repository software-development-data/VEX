import{equipHeroGear}from'./lootEconomy.js';
import{equipCompanionItem}from'./companionEquipment.js';
import{saveState,recalcVitality,addLog}from'./state.js';
const recoveryKey85=key=>typeof key==='string'&&/^(potionsHp|potionsMp|fruit:[1-9])$/.test(key);
export function ensureRecoverySlots85(s){
 const slots=Array.isArray(s.itemSlots)?s.itemSlots:[];
 s.itemSlots=[0,1].map(i=>recoveryKey85(slots[i])?slots[i]:i===0?'potionsHp':'potionsMp');
 return s.itemSlots;
}
export function useRecoveryItem(s,key,kind='hero'){
 if(!recoveryKey85(key)||!['hero','ifrit','zegion'].includes(kind))return false;
 const d=kind==='hero'?s:kind==='ifrit'?s.disciple:s.secondDisciple;
 if(!d||kind!=='hero'&&!d.unlocked||!Number.isFinite(d.hp)||d.hp<=0||d.deadUntil>Date.now())return false;
 const fruit=key.startsWith('fruit:'),lv=Number(key.split(':')[1]),stock=fruit?s.inventory?.devilFruit:s.inventory,field=fruit?lv:key;
 if(!stock||!Number.isInteger(stock[field])||stock[field]<=0)return false;
 const maxHp=kind==='hero'?s.derived?.maxHp:d.maxHp||50,maxMp=kind==='hero'?s.derived?.maxMp:d.maxMp||50,hp=fruit||key==='potionsHp',mp=fruit||key==='potionsMp';
 if(hp&&(!Number.isFinite(maxHp)||maxHp<=0)||mp&&(!Number.isFinite(maxMp)||maxMp<=0))return false;
 if((!hp||d.hp>=maxHp)&&(!mp||(d.mp??maxMp)>=maxMp))return false;
 stock[field]--;if(fruit)s.devilFruitUsed=(s.devilFruitUsed||0)+1;
 if(hp)d.hp=Math.min(maxHp,d.hp+maxHp*(fruit?lv*.1:.5));
 if(mp)d.mp=Math.min(maxMp,(d.mp??maxMp)+maxMp*(fruit?lv*.1:.5));
 saveState(s);return true;
}
let itemRefreshTimer;
export function installCombatUtilities(s,world,player,ui){
 const dock=document.querySelector('.dock-top-actions');if(!dock)return;
 const target=document.createElement('button');target.className='act-btn';target.id='btn-change-target';target.innerHTML='<img src="assets/painted/target-v59.png?v=3" alt=""><small>Đổi mục tiêu</small>';target.setAttribute('aria-label','Đổi mục tiêu');target.title='Đổi mục tiêu: chọn quái tiếp theo';target.onclick=()=>{const list=world.enemies.filter(e=>e.hp>0);if(!list.length){s.lastAttacker=null;return;}const chosen=list[(list.findIndex(e=>e.uid===s.lastAttacker)+1)%list.length];s.lastAttacker=chosen.uid;target.dataset.target=chosen.uid;target.setAttribute('aria-label','Đổi mục tiêu: '+chosen.name);target.title='Mục tiêu: '+chosen.name;};document.querySelector('.skill-row').append(target);
 ensureRecoverySlots85(s);const bar=document.createElement('div');bar.className='custom-item-slots';dock.after(bar);
 const refresh=()=>{bar.querySelectorAll('[data-item-slot]').forEach(b=>{const key=s.itemSlots[Number(b.dataset.itemSlot)],fruit=key.startsWith('fruit:'),stock=Number(fruit?s.inventory.devilFruit?.[key.split(':')[1]]:s.inventory[key])||0;b.dataset.stock=stock;b.querySelector('.item-stock').textContent=stock;b.classList.toggle('empty',stock===0);b.title=(key==='potionsHp'?'Bình HP':key==='potionsMp'?'Bình MP':'Quả hồi phục')+' · Còn '+stock+' · Bấm để dùng';});};
 const paint=()=>{bar.innerHTML=s.itemSlots.map((key,i)=>`<button data-item-slot="${i}" title="Bấm để dùng; bấm chuột phải để đổi vật phẩm"><img src="assets/painted/${key==='potionsHp'?'loot-hp.png':key==='potionsMp'?'loot-mp.png':'devil-fruit.png'}" alt=""><span class="item-stock"></span></button>`).join('');bar.querySelectorAll('button').forEach(b=>{const i=Number(b.dataset.itemSlot),key=s.itemSlots[i];b.setAttribute('aria-label',key==='potionsHp'?'Dùng bình HP':key==='potionsMp'?'Dùng bình MP':'Dùng quả hồi phục');b.onclick=e=>{e.preventDefault();e.stopPropagation();const key=s.itemSlots[i],ok=useRecoveryItem(s,key);if(ok){b.classList.remove('item-used');void b.offsetWidth;b.classList.add('item-used');setTimeout(()=>b.classList.remove('item-used'),280);addLog(s,key==='potionsHp'?'Đã dùng bình HP.':key==='potionsMp'?'Đã dùng bình MP.':'Đã dùng quả hồi phục.');}else addLog(s,Number(b.dataset.stock)<=0?'Đã hết vật phẩm hồi phục.':s.hp<=0?'Không thể dùng khi đã chết.':'HP/MP tương ứng đã đầy.');refresh();};b.oncontextmenu=e=>{e.preventDefault();const choices=['potionsHp','potionsMp',...Object.entries(s.inventory.devilFruit||{}).filter(([,n])=>n>0).map(([lv])=>'fruit:'+lv)];s.itemSlots[i]=choices[(choices.indexOf(s.itemSlots[i])+1)%choices.length];saveState(s);paint();};b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();const key=e.dataTransfer.getData('vex-item');if(/^(potionsHp|potionsMp|fruit:[1-9])$/.test(key)){s.itemSlots[i]=key;saveState(s);paint();}};});refresh();};paint();clearInterval(itemRefreshTimer);itemRefreshTimer=setInterval(refresh,300);
 const body=document.querySelector('.modal-body');
 body.addEventListener('click',e=>{const b=e.target.closest('[data-use-potion],[data-fruit],[data-equip-hero]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();document.querySelector('.item-action-menu')?.remove();const menu=document.createElement('div');menu.className='item-action-menu';menu.style.left=Math.max(8,Math.min(innerWidth-180,e.clientX))+'px';menu.style.top=Math.max(8,Math.min(innerHeight-180,e.clientY))+'px';const key=b.dataset.fruit?'fruit:'+b.dataset.fruit:b.dataset.usePotion?'potions'+b.dataset.usePotion:null;
 const action=(label,fn)=>{const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>{menu.remove();fn();};menu.append(btn);};action(b.dataset.equipHero?'Mặc trang bị':'Sử dụng',()=>{if(key){useRecoveryItem(s,key);refresh();ui.renderModal(s,world);}else b.onclick?.call(b,new Event('click'));});if(key)for(let i=0;i<2;i++)action('Gán ô '+(i+1),()=>{s.itemSlots[i]=key;saveState(s);paint();});action('Vứt bỏ 1',()=>{if(b.dataset.equipHero)s.gearBag=s.gearBag.filter(g=>g.uid!==b.dataset.equipHero);else if(key?.startsWith('fruit:'))s.inventory.devilFruit[key.split(':')[1]]=Math.max(0,(s.inventory.devilFruit[key.split(':')[1]]||0)-1);else if(key)s.inventory[key]=Math.max(0,(s.inventory[key]||0)-1);saveState(s);ui.renderModal(s,world);});action('Đóng',()=>{});document.body.append(menu);
 },true);
 const game=document.getElementById('game-canvas');game.ondragover=e=>e.preventDefault();game.ondrop=e=>{e.preventDefault();const uid=e.dataTransfer.getData('vex-gear');if(uid&&equipHeroGear(s,uid)){recalcVitality(s,false);saveState(s);ui.renderModal(s,world);}};
body.addEventListener('dragover',e=>{if(e.target.closest('#equipment-hero,.equipment-surface,.companion-stage'))e.preventDefault();});body.addEventListener('drop',e=>{const target=e.target.closest('#equipment-hero,.equipment-surface,.companion-stage');if(!target)return;e.preventDefault();const kind=target.classList.contains('companion-stage')?ui.companionSlot:'hero',uid=e.dataTransfer.getData('vex-gear'),cuid=e.dataTransfer.getData('vex-companion-gear'),key=e.dataTransfer.getData('vex-item');if(kind==='hero'&&uid)equipHeroGear(s,uid);else if(kind!=='hero'&&cuid)equipCompanionItem(kind==='ifrit'?s.disciple:s.secondDisciple,cuid);else if(key)useRecoveryItem(s,key,kind);recalcVitality(s,false);saveState(s);ui.renderModal(s,world);});
new MutationObserver(()=>{body.querySelectorAll('[data-cequip]').forEach(b=>{b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('vex-companion-gear',b.dataset.cequip);});body.querySelectorAll('[data-use-potion],[data-fruit],[data-equip-hero]').forEach(b=>{b.draggable=true;b.ondragstart=e=>{if(b.dataset.equipHero)e.dataTransfer.setData('vex-gear',b.dataset.equipHero);else e.dataTransfer.setData('vex-item',b.dataset.fruit?'fruit:'+b.dataset.fruit:'potions'+b.dataset.usePotion);};});}).observe(body,{childList:true,subtree:true});
}
