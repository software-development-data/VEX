import test from 'node:test';import assert from 'node:assert/strict';
import {createInitialState} from '../js/state.js';
import {ensureCollection,equipCompanion,companionVisual,COMPANION_CATALOG} from '../js/companionCatalog.js';
import {companionSkillCatalog} from '../js/companionProgression.js';
import {abilityOrigin} from '../js/actorAbilities.js';
test('Lumier and Azur reuse earned collection records without granting disciples or losing equipment',()=>{
 const s=createInitialState();ensureCollection(s);assert.equal(s.disciple.unlocked,false);assert.equal(s.secondDisciple.unlocked,false);
 const bag=[{uid:'saved-ring',itemId:'ring'}];Object.assign(s.companionRoster.lam_diem,{owned:true,name:'Lâm Diệm',level:47,exp:1234,bag,gearInitialized:true});
 assert.ok(equipCompanion(s,'lam_diem','ifrit'));ensureCollection(s);assert.equal(s.disciple.name,'Lumier');assert.equal(s.disciple.level,47);assert.equal(s.disciple.exp,1234);assert.deepEqual(s.disciple.bag,bag);
 assert.equal(companionVisual(s,'ifrit',{}),'lumier');assert.equal(companionVisual(s,'ifrit',{formTimer:1}),'lumier-form');
 assert.equal(companionSkillCatalog(s,'ifrit').find(x=>x.level===6).id,'icelance');
 assert.equal(COMPANION_CATALOG.ifrit.transform,'ifrit-dragon');assert.equal(COMPANION_CATALOG.zegion.transform,'zegion-beetle');
});
test('new compact transformations cast near their own bodies and mirror correctly',()=>{
 for(const id of ['lam_diem','hai_lam']){const r=abilityOrigin({x:400,y:232,formTimer:1,companionId:id},'ifrit'),l=abilityOrigin({x:400,y:232,flip:true,formTimer:1,companionId:id},'ifrit');assert.equal(r.y,l.y);assert.ok(r.y>=200&&r.y<232);assert.equal(r.x-400,400-l.x);}
});
