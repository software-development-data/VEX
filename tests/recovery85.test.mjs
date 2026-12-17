import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState} from '../js/state.js';
import {useRecoveryItem,ensureRecoverySlots85} from '../js/itemActions.js';
test('malformed recovery slots are repaired to exactly two usable bindings',()=>{
 for(const itemSlots of [null,{},[null],['bad','fruit:0','potionsHp'],['fruit:10','fruit:2']]){
  const s={itemSlots};const slots=ensureRecoverySlots85(s);assert.equal(slots.length,2);
  assert.ok(slots.every(k=>/^(potionsHp|potionsMp|fruit:[1-9])$/.test(k)));
 }
 const s={itemSlots:['fruit:9','potionsHp']};assert.deepEqual(ensureRecoverySlots85(s),['fruit:9','potionsHp']);
});
test('invalid fruit levels and unknown recipients cannot consume stock',()=>{
 const s=createInitialState();s.hp=1;s.mp=1;s.inventory.devilFruit={0:1,10:1};
 const before=JSON.stringify(s.inventory);
 for(const key of ['fruit:0','fruit:10','fruit:2x','fruit:-1',null,{}])assert.equal(useRecoveryItem(s,key),false);
 assert.equal(useRecoveryItem(s,'potionsHp','unknown'),false);assert.equal(JSON.stringify(s.inventory),before);
});
test('missing inventory, fractional stock and invalid limits are rejected without throwing or consuming',()=>{
 const s=createInitialState();s.hp=1;s.mp=1;
 s.inventory.potionsHp=.5;assert.equal(useRecoveryItem(s,'potionsHp'),false);assert.equal(s.inventory.potionsHp,.5);
 s.inventory.potionsHp=2;s.derived.maxHp=NaN;assert.equal(useRecoveryItem(s,'potionsHp'),false);assert.equal(s.inventory.potionsHp,2);
 s.inventory={};assert.equal(useRecoveryItem(s,'fruit:2'),false);
});
