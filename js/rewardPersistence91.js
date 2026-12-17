import{saveState}from'./state.js';
const pending=new WeakSet();
export function saveRewards91(s){if(pending.has(s))return;pending.add(s);queueMicrotask(()=>{pending.delete(s);saveState(s);if(typeof window!=='undefined')window.dispatchEvent(new Event('loot-updated91'));});}
