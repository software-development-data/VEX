// Move existing controls, preserving listeners, IDs and one destination per feature.
export const HUD_FEATURES103=[['btn-open-inventory','Nhân vật'],['btn-community','Hòm thư'],['btn-attendance69','Điểm danh'],['btn-open-quest-journal','Nhiệm vụ'],['btn-rank69','Xếp hạng'],['btn-open-farm','Trang trại'],['btn-item-shop','Cửa hàng'],['btn-open-settings90','Cài đặt']];
export function installFeatureDock103(){
 const parent=document.querySelector('.hud-right-col'),menu=document.querySelector('.quick-menu');if(!parent||!menu)return;
 const dock=document.createElement('nav');dock.className='feature103-dock';dock.setAttribute('aria-label','Chức năng nhanh');parent.append(dock);
 const entries=HUD_FEATURES103.map(([id,label])=>{const button=document.getElementById(id);if(!button)return null;const home=document.createComment('home:'+id);button.before(home);button.classList.remove('hud-attendance102');const span=button.querySelector(':scope>span');const full=span?.textContent||label;button.title=full;button.setAttribute('aria-label',full);return{button,home,span,label,full};}).filter(Boolean);
 const layout=()=>{const portrait=innerWidth<601,limit=portrait?4:innerWidth<760&&innerHeight<481?2:innerWidth>=1100&&innerHeight>=650?8:4;
 for(const[i,e]of entries.entries()){const visible=i<limit;if(visible)dock.append(e.button);else e.home.after(e.button);e.button.classList.toggle('feature103-action',visible);e.button.classList.toggle('q-btn',!visible);if(e.span)e.span.textContent=visible?e.label:e.full;}
 for(const group of menu.querySelectorAll('.menu98-group'))group.hidden=!group.querySelector('button');
 const anchor=portrait?document.querySelector('.vex-world-feed'):document.getElementById('btn-menu-tray'),r=anchor.getBoundingClientRect(),p=parent.getBoundingClientRect();dock.style.top=Math.round(r.bottom-p.top+10)+'px';dock.dataset.visible=String(limit);
 };
 let frame;const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(layout);};window.addEventListener('resize',schedule);new ResizeObserver(schedule).observe(document.getElementById('viewport-stage'));layout();
}
