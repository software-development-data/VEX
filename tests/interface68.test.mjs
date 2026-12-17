import test from 'node:test';
import assert from 'node:assert/strict';
import {PixelRenderer} from '../js/renderer.js';
import {createInitialState} from '../js/state.js';
import {WorldManager} from '../js/world.js';
import {CombatManager} from '../js/combat.js';

test('label canvas clears its full HD surface even when adaptive game raster drops to 540p',()=>{
 const state=createInitialState(),world=new WorldManager();world.loadProvince('hanoi');world.enemies=[];
 const calls=[],ctx=new Proxy({setTransform(...a){calls.push(['transform',...a]);},clearRect(...a){calls.push(['clear',...a]);}},{get(o,k){return k in o?o[k]:()=>{}},set(o,k,v){o[k]=v;return true;}});
 const view={tctx:ctx,textCanvas:{width:1280,height:720},canvas:{width:960,height:540,dataset:{}}};
 PixelRenderer.prototype.drawCrispLabels.call(view,0,state,world,{x:200,y:232,animTime:0,animState:'idle',flip:false},null);
 assert.deepEqual(calls[0],['transform',1,0,0,1,0,0]);assert.deepEqual(calls[1],['clear',0,0,1280,720]);
});

test('punch contact does not teleport the hero and emits a short physical impact at the enemy',()=>{
 const state=createInitialState(),world=new WorldManager();world.loadProvince('hanoi');const combat=new CombatManager(),hero={x:200,y:232,animTimer:0,ghosts:[],flip:false};
 const enemy={uid:'contact',x:230,y:232,hp:100,maxHp:100,exp:1,gold:0,isBoss:false};world.enemies=[enemy];
 assert.equal(combat.castSkill('basic',hero,state,world),true);assert.equal(hero.x,200);assert.equal(hero.y,232);assert.equal(enemy.hp,100);
 combat.update(.14,hero,state,world);assert.ok(enemy.hp<100);assert.ok(combat.fxList.some(f=>f.art==='impact'));assert.equal(hero.x,200);assert.equal(hero.y,232);
});
