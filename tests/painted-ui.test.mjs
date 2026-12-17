import test from 'node:test';
import assert from 'node:assert/strict';
import {installPaintedUI} from '../js/paintedEnvironment.js';

test('painted HUD uses complete individual approved icons, including the original Dragon fist',()=>{
 const saved=globalThis.document,icons=new Map(),base={style:{}},awake={dataset:{race:'dragon'}};
 globalThis.document={querySelector(selector){return {replaceWith(im){icons.set(selector,im);}};},createElement(tag){assert.equal(tag,'img');return {};},getElementById(id){return id==='joystick-base'?base:id==='skill-btn-awaken'?awake:null;}};
 try{installPaintedUI();assert.equal(icons.size,9);for(const [selector,im]of icons){const name=selector.match(/#skill-btn-([^ ]+)/)[1];assert.equal(im.src,['fireball','icelance','lightning','clones','dash'].includes(name)?'assets/painted/hud68-dragon-'+name+'.png':name==='basic'?'assets/painted/control-attack.png?v=55':'assets/painted/skill-'+name+'.png');}assert.ok(base.style.backgroundImage.includes('movement-ring.png'));}finally{globalThis.document=saved;}
});

test('late environment load preserves a non-Dragon awakening icon',()=>{
 const saved=globalThis.document;let replacedAwaken=false;
 globalThis.document={querySelector(selector){return {replaceWith(){if(selector.includes('awaken'))replacedAwaken=true;}};},createElement(){return {};},getElementById(id){return id==='skill-btn-awaken'?{dataset:{race:'slime'}}:null;}};
 try{installPaintedUI();assert.equal(replacedAwaken,false);}finally{globalThis.document=saved;}
});
