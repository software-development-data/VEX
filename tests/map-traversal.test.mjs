import test from 'node:test';import assert from 'node:assert/strict';
import{PROVINCES}from'../js/data/provinces.js';
import{edgeDestination,crossedMapExit}from'../js/mapTraversal.js';
test('every map has reversible left and right exits, including endpoints',()=>{for(const p of PROVINCES){const right=edgeDestination(p.id,1),left=edgeDestination(p.id,-1);assert.ok(right&&left);assert.equal(edgeDestination(right.id,-1).id,p.id);assert.equal(edgeDestination(left.id,1).id,p.id);}});
test('walking exit is available at level one without waypoint or unlock data',()=>{assert.equal(edgeDestination('hanoi',1).id,'haiphong');assert.equal(edgeDestination('haiphong',-1).id,'hanoi');});
test('transition occurs at visible portal with outward input, never while moving inward',()=>{assert.equal(crossedMapExit(1844,1,52,1860),1);assert.equal(crossedMapExit(68,-1,52,1860),-1);assert.equal(crossedMapExit(1844,-1,52,1860),0);assert.equal(crossedMapExit(68,1,52,1860),0);assert.equal(crossedMapExit(1860,0,52,1860),0);});
