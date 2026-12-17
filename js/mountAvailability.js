export const MOUNTS_LOCKED=true;
export function suspendRiding(state){if(MOUNTS_LOCKED&&state.activeMount!=='none'){state.parkedMountId=state.activeMount;state.activeMount='none';}return state;}
export function buyMount(state,id,catalog){const spec=catalog.find(m=>m.id===id);if(!spec||id==='none'||state.ownedMounts.includes(id)||state.gold<spec.costGold)return false;state.gold-=spec.costGold;state.ownedMounts.push(id);return true;}
