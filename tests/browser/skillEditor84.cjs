const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs/promises'),path=require('node:path');
(async()=>{
 const dir=await fs.mkdtemp('/workspace/skill-editor84-');
 const server=spawn(process.execPath,['server/dev.mjs'],{env:{...process.env,VEX_DATA_DIR:dir,PORT:'43284'},stdio:['ignore','pipe','pipe']});let browser;
 try{
  await new Promise(r=>server.stdout.once('data',r));
  browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  const {createInitialState,recalcVitality}=await import('../../js/state.js');
  for(const viewport of [{width:1280,height:720},{width:844,height:390},{width:390,height:844}]){
   const context=await browser.newContext({viewport}),p=await context.newPage(),base='http://127.0.0.1:43284';
   const login={username:'editor84'+viewport.width,password:'EditorTest123!'};
   await context.request.post(base+'/api/register',{data:login});await context.request.post(base+'/api/login',{data:login});
   const s=createInitialState();s.level=17;s.provinceId='trangtrai';recalcVitality(s,true);
   await context.request.post(base+'/api/character',{data:{character:s}});await p.goto(base);await p.click('#btn-continue-game');
   await p.waitForFunction(()=>document.querySelectorAll('[data-loadout-hidden="false"]').length===5);
   const open=async()=>{await p.click('#btn-menu-tray');await p.click('#btn-open-skill-loadout');await p.locator('.loadout84').waitFor();};
   await open();
   await p.selectOption('[data-loadout-slot="0"]','dash');
   if(await p.inputValue('[data-loadout-slot="1"]')!=='fireball')throw Error('No automatic exchange');
   await p.selectOption('[data-loadout-slot="0"]','meteor');
   if(!await p.locator('[data-slot-status="0"]').textContent().then(t=>t.includes('Lv.25')))throw Error('Unlock level missing');
   await p.fill('[data-loadout-key="meteor"]','j');await p.click('#save-loadout82');
   if(await p.locator('#loadout82-message').getAttribute('data-error')!=='true')throw Error('Invalid key accepted');
   await p.fill('[data-loadout-key="meteor"]','q');
   const arrows=await p.evaluate(()=>{const el=document.querySelector('[data-loadout-key="meteor"]'),e=new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true});el.dispatchEvent(e);return e.defaultPrevented;});
   if(arrows)throw Error('Game swallowed editor navigation key');
   await p.click('#save-loadout82');await p.click('#btn-modal-close');
   await p.waitForFunction(()=>document.querySelector('#skill-btn-meteor').dataset.skillSlot==='1'&&document.querySelector('#skill-btn-meteor .sk-key').textContent==='Q');
   await open();await p.click('#reset-loadout84');
   if(await p.inputValue('[data-loadout-slot="0"]')!=='fireball'||await p.inputValue('[data-loadout-key="meteor"]')!=='b')throw Error('Reset draft failed');
   await p.click('#btn-modal-close');await open();
   if(await p.inputValue('[data-loadout-slot="0"]')!=='meteor')throw Error('Unsaved reset changed character');
   await p.evaluate(()=>Promise.all([...document.querySelectorAll('.loadout84 img')].map(im=>im.decode())));
   if(await p.locator('.loadout84-slot').count()!==5)throw Error('Not five slot previews');
   const overflow=await p.locator('#modal-body').evaluate(e=>e.scrollWidth>e.clientWidth+2);if(overflow)throw Error('Horizontal overflow');
   await p.locator('#game-modal').screenshot({path:'/workspace/artifacts/v84-editor-'+viewport.width+'.png'});
   await p.click('#reset-loadout84');await p.click('#save-loadout82');await p.click('#btn-modal-close');
   await p.waitForFunction(()=>document.querySelector('#skill-btn-fireball').dataset.skillSlot==='1');
   await p.waitForTimeout(600);await p.reload();await p.click('#btn-continue-game');await p.waitForFunction(()=>document.querySelector('#skill-btn-fireball').dataset.skillSlot==='1');
   await open();if(await p.inputValue('[data-loadout-key="meteor"]')!=='b')throw Error('Saved reset did not persist');
   await context.close();console.log('PASS slot swap, preview, unlock, key validation, editor navigation, reset draft/save/persistence',viewport.width);
  }
 }finally{await browser?.close();server.kill();await fs.rm(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
