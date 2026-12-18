// Layout state belongs to the view, never to the saved character or combat loadout.
export function installEquipmentLayout98(ui,body){
 delete body.dataset.equipmentPane98;
 if(ui.activeModal!=='equipment')return;
 const profile=body.querySelector(':scope > .equipment-layout'),bag=body.querySelector(':scope > .inventory68');if(!profile||!bag)return;
 const nav=document.createElement('nav');nav.className='equipment98-switch';nav.setAttribute('aria-label','Vùng nhân vật và hành trang');
 const selected=ui.equipmentPane98==='profile'?'profile':'bag';body.dataset.equipmentPane98=selected;
 for(const[id,label]of[['profile','Nhân vật'],['bag','Hành trang']]){const b=document.createElement('button');b.className='btn-sm';b.type='button';b.dataset.equipmentPane98=id;b.textContent=label;b.setAttribute('aria-pressed',String(selected===id));b.onclick=()=>{ui.equipmentPane98=id;body.dataset.equipmentPane98=id;nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));body.scrollTop=0;};nav.append(b);}
 const top=body.querySelector(':scope > .character97-navigation');if(top)top.after(nav);else body.prepend(nav);
}
export function installGroupedMenu98(){
 const menu=document.querySelector('.quick-menu');if(!menu||menu.dataset.grouped98)return;menu.dataset.grouped98='true';menu.setAttribute('aria-label','Chức năng game');
 const dismiss=document.createElement('button');dismiss.type='button';dismiss.className='menu98-dismiss';dismiss.setAttribute('aria-label','Đóng menu');const close=()=>{document.querySelector('.hud-right-col')?.classList.remove('menu-open');document.getElementById('btn-menu-tray')?.setAttribute('aria-expanded','false');};dismiss.onclick=close;menu.before(dismiss);document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 const groups=[['Nhân vật & đồng hành',['btn-open-inventory','btn-open-skill-loadout','btn-open-disciple','btn-open-pets','btn-open-jewels','btn-open-mount-hud']],['Thế giới & hoạt động',['btn-open-map','btn-open-quest-journal','btn-open-farm','btn-open-vex-world','btn-community','btn-rank69','btn-attendance69']],['Chế tạo & cửa hàng',['btn-open-forge','btn-item-shop','btn-open-market','btn-open-disciple-shop']],['Hệ thống',['btn-open-settings90','btn-reset-save']]];
 const assigned=new Set();for(const[label,ids]of groups){const section=document.createElement('section');section.className='menu98-group';const heading=document.createElement('h4');heading.textContent=label;section.append(heading);const grid=document.createElement('div');grid.className='menu98-grid';for(const id of ids){const b=menu.querySelector('#'+id);if(!b)continue;grid.append(b);assigned.add(b);}section.append(grid);if(grid.children.length)menu.append(section);}
 // Preserve newly added or optional actions rather than silently losing features.
 const rest=[...menu.querySelectorAll(':scope > button')].filter(b=>!assigned.has(b)&&!['btn-open-stats','btn-titles'].includes(b.id));if(rest.length){const section=document.createElement('section');section.className='menu98-group';const title=document.createElement('h4');title.textContent='Tiện ích khác';const grid=document.createElement('div');grid.className='menu98-grid';rest.forEach(b=>grid.append(b));section.append(title,grid);menu.append(section);}
}
