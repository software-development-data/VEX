import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultSkillDraft84,swapSkillSlot84,saveSkillLoadout82} from '../js/skillLoadout82.js';
test('equipping a skill from another visible slot swaps positions and preserves five distinct skills',()=>{
 const {slots}=defaultSkillDraft84(),next=swapSkillSlot84(slots,0,slots[3]);
 assert.equal(next[0],slots[3]);assert.equal(next[3],slots[0]);assert.equal(new Set(next).size,5);assert.notEqual(next,slots);
 assert.deepEqual(swapSkillSlot84(slots,0,'meteor'),['meteor',...slots.slice(1)]);
 assert.deepEqual(swapSkillSlot84(slots,0,slots[0]),slots);
});
test('reset is an independent draft; validation and reset do not change the saved character',()=>{
 const s={skillLoadout:['meteor','blackhole','awaken','dash','clones'],skillHotkeys:{}},before=JSON.stringify(s);
 const a=defaultSkillDraft84(),b=defaultSkillDraft84();a.keys.meteor='q';a.slots[0]='awaken';assert.equal(b.keys.meteor,'b');assert.equal(b.slots[0],'fireball');
 assert.ok(saveSkillLoadout82({},a.slots,{...a.keys,meteor:'w'}));assert.equal(JSON.stringify(s),before);
 assert.equal(saveSkillLoadout82(s,b.slots,b.keys),null);assert.deepEqual(s.skillLoadout,b.slots);
});
