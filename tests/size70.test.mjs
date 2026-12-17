import test from'node:test';import assert from'node:assert/strict';
import{HUMAN_HEIGHT,companionHeight70,adultCompanionScale70}from'../js/visualScale70.js';
import{drawChildCompanion,CHILD_ART_FILES}from'../js/childCompanionArt.js';
import{raceFlightOrigin69}from'../js/raceFlight69.js';
test('growth stays monotonic at19 to20 and every adult companion shares the human standing scale',()=>{let last=0;for(let lv=1;lv<=25;lv++){const h=companionHeight70(lv);assert.ok(h>=last);last=h;}for(const[k,n]of Object.entries({'disciple-female':289/4.5,'disciple-rage':289/4.5,zegion:288/4.5,lumier:54,azur:54}))assert.ok(Math.abs(n*adultCompanionScale70(k)-HUMAN_HEIGHT)<1e-9);});
test('young companions retain one pixel scale across idle, run and punch, instead of resizing each pose',()=>{const assets=Object.fromEntries(CHILD_ART_FILES.map(k=>[k,{width:384,height:400}]));for(const key of['disciple-female','zegion','lumier','azur'])for(const level of[1,5,10,19]){const scales=[],c={globalAlpha:1,save(){},restore(){},translate(){},scale(){},drawImage(im,x,y,w){scales.push(w/im.width);}};for(const animState of['idle','walk','attack'])assert.equal(drawChildCompanion(c,assets,0,0,key,{level,animState,animTime:0}),true);assert.ok(scales.every(n=>Math.abs(n-scales[0])<1e-12));}});
test('flight projectile hand offset follows the reduced body scale and mirrors correctly',()=>{const r=raceFlightOrigin69({x:100,y:200}),l=raceFlightOrigin69({x:100,y:200,flip:true});assert.ok(Math.abs((r.x-100)-(100-l.x))<1e-10);assert.ok(r.y<190&&r.y>120);});

test('baby, child and adult stages have visibly distinct body heights',()=>{assert.deepEqual([1,5,10,19,20].map(companionHeight70),[18,22,36,46.8,64]);assert.ok(companionHeight70(5)<HUMAN_HEIGHT*.4);assert.ok(companionHeight70(10)<HUMAN_HEIGHT*.6);});
