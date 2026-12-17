const{chromium}=require('playwright'),{spawn}=require('node:child_process'),fs=require('node:fs/promises');
(async()=>{
 const dir=await fs.mkdtemp('/workspace/materials86-'),server=spawn(process.execPath,['server/dev.mjs'],{env:{...process.env,VEX_DATA_DIR:dir,PORT:'43286'},stdio:['ignore','pipe','pipe']});let b;
 try{
  await new Promise(r=>server.stdout.once('data',r));b=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  const{createInitialState,recalcVitality}=await import('../../js/state.js'),{ensureFarmSystems}=await import('../../js/farmSystems.js');
  for(const viewport of[{width:1280,height:720},{width:844,height:390},{width:390,height:844}]){
   const c=await b.newContext({viewport}),p=await c.newPage(),base='http://127.0.0.1:43286',login={username:'art86'+viewport.width,password:'MaterialTest123!'},errors=[];p.on('pageerror',e=>errors.push(e.message));
   await c.request.post(base+'/api/register',{data:login});await c.request.post(base+'/api/login',{data:login});
   const s=createInitialState();s.level=60;s.provinceId='trangtrai';s.gold=10000000;recalcVitality(s,true);s.inventory.stones=12;s.inventory.stoneTiers=Object.fromEntries(Array.from({length:8},(_,i)=>[i+2,3]));for(const k of['herbs','seeds'])s.inventory[k]={huyet_nguyet:3,nam_tim:3,hoa_bang:3};ensureFarmSystems(s);
   await c.request.post(base+'/api/character',{data:{character:s}});await p.goto(base);await p.click('#btn-continue-game');await p.waitForFunction(()=>!document.querySelector('#screen-game').classList.contains('hidden'));
   const open=async id=>{await p.click('#btn-menu-tray');await p.click('#'+id);await p.locator('#game-modal').waitFor({state:'visible'});};
   const check=async name=>{await p.evaluate(()=>Promise.all([...document.querySelectorAll('#game-modal img')].map(im=>im.decode())));if(await p.locator('#modal-body').evaluate(e=>e.scrollWidth>e.clientWidth+2))throw Error(name+' horizontal overflow');await p.locator('#game-modal').screenshot({path:'/workspace/artifacts/v86-'+name+'-'+viewport.width+'.png'});};
   await open('btn-open-equipment');await p.click('[data-bag-filter="material"]');
   const icons=await p.locator('.inventory68-item>img').evaluateAll(ims=>ims.map(im=>im.getAttribute('src')));if(icons.length!==15||new Set(icons).size!==15||icons.some(x=>!x.includes('material86-')))throw Error('Material art not distinct '+JSON.stringify(icons));await check('inventory');await p.click('#btn-modal-close');
   await open('btn-item-shop');for(let i=1;i<=9;i++){const id=i===1?'stones':'stone:'+i,src=await p.locator(`[data-shop-buy="${id}"]`).locator('..').locator('img').getAttribute('src');if(!src.endsWith(`material86-stone-${i}.png`))throw Error('Wrong shop stone '+i);}await check('shop');await p.click('#btn-modal-close');
   await open('btn-open-forge');await p.selectOption('#forge-stone62','9');if(!await p.locator('.forge86-material img').getAttribute('src').then(s=>s.endsWith('stone-9.png')))throw Error('Forge preview did not update');await check('forge');await p.click('#btn-modal-close');
   await open('btn-open-farm');if(await p.locator('.material86-seed-icon').count()!==3)throw Error('Farm seed art missing');await check('farm');await p.click('[data-farm-tab="chest"]');await check('chest');
   await p.evaluate(async()=>{const g=(await import('/assets/painted/materials86-geometry.js')).default;if(Object.keys(g).length!==17)throw Error('Incomplete assets');await Promise.all(Object.keys(g).map(k=>new Promise((resolve,reject)=>{const im=new Image;im.onload=()=>im.width===256&&im.height===256?resolve():reject(Error('Wrong size '+k));im.onerror=reject;im.src='/assets/painted/'+k+'.png';})));});
   if(errors.length)throw Error(errors.join('; '));await c.close();console.log('PASS 17 images decoded; distinct materials in inventory/shop/forge/farm/chest; no overflow or runtime error',viewport.width);
  }
 }finally{await b?.close();server.kill();await fs.rm(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exit(1)});
