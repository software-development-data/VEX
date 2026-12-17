const KEY='wizard-village-prototype-v1';
// Replace this adapter with authenticated API calls later; gameplay does not depend on localStorage.
export const localAdapter={
 load(){try{const d=JSON.parse(localStorage.getItem(KEY));return d?.version===1&&['hoa','thuy'].includes(d.academy)?d:null;}catch{return null;}},
 save(game){try{localStorage.setItem(KEY,JSON.stringify({version:1,academy:game.player.academy,kills:game.state.kills,potions:game.state.potions}));}catch{}},
};
