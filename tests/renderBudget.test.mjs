import test from 'node:test';import assert from 'node:assert/strict';import {RenderBudget} from '../js/renderBudget.js';
test('raster budget lowers work under sustained load without rebuilding repeatedly after a fast window',()=>{const b=new RenderBudget();for(let i=0;i<60;i++)b.sample(30);assert.equal(b.cap,720);for(let i=0;i<100;i++)b.sample(3);assert.equal(b.cap,720);for(let i=0;i<300;i++)b.sample(3);assert.equal(b.cap,720);});

test('portrait/mobile starts at720 raster without changing simulation',()=>{const b=new RenderBudget();b.setViewport(390,844);assert.equal(b.cap,720);for(let i=0;i<1000;i++)b.sample(1);assert.equal(b.cap,720);});
test('slow presentation lowers raster even when JS drawing looks fast',()=>{const b=new RenderBudget();for(let i=0;i<60;i++)b.sample(3,33);assert.equal(b.cap,720);});
test('persistently overloaded devices use540 raster while text stays on its own layer',()=>{const b=new RenderBudget();for(let i=0;i<180;i++)b.sample(28,40);assert.equal(b.cap,540);b.setViewport(390,844);assert.equal(b.cap,540);for(let i=0;i<1000;i++)b.sample(1,16);assert.equal(b.cap,540);});
