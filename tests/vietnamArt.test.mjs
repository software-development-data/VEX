import {PROVINCES} from '../js/data/provinces.js';
import test from 'node:test';import assert from 'node:assert/strict';
import {VIETNAM_SCENES} from '../js/paintedEnvironment.js';
import {provinceVisual} from '../js/data/provinceVisuals.js';
import {locomotionPhase} from '../js/locomotionClock.js';
import {existsSync} from 'node:fs';
test('regional paintings are attached to Vietnamese destinations without overwriting region IDs',()=>{assert.equal(VIETNAM_SCENES.hanoi,'hanoi');assert.equal(VIETNAM_SCENES.hue,'hue');assert.equal(VIETNAM_SCENES.cantho,'mekong');assert.equal(VIETNAM_SCENES.daklak,'highlands');assert.equal(VIETNAM_SCENES.hcm,'southcity');for(const [id,scene] of Object.entries(VIETNAM_SCENES)){assert.equal(provinceVisual(id).provinceId,id);assert.ok(existsSync(new URL('../assets/painted/vietnam-'+scene+'.jpg',import.meta.url)));}});
test('run phase moves continuously with distance and stops exactly when blocked',()=>{const actor={};assert.equal(locomotionPhase(actor,0),0);assert.equal(locomotionPhase(actor,.5),.25);assert.equal(locomotionPhase(actor,.5),.25);assert.equal(locomotionPhase(actor,1),.5);assert.equal(locomotionPhase(actor,1000),0);});

test('all34 destinations resolve to a painted Vietnamese region',()=>{assert.equal(PROVINCES.length,34);for(const p of PROVINCES)assert.ok(VIETNAM_SCENES[p.id],p.id);});
