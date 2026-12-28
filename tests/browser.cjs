const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright');
const site=path.resolve(__dirname,'../site');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{try{const pathname=new URL(req.url,'http://localhost').pathname;const file=path.resolve(site,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(site+path.sep))throw Error('bad path');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));}catch{res.writeHead(404).end('Not found');}});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const base='http://127.0.0.1:'+server.address().port;
  for(const width of [1280,930,768,390,320])for(const motion of ['no-preference','reduce']){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:motion});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.__csv=null;const create=URL.createObjectURL.bind(URL),click=HTMLAnchorElement.prototype.click;
    URL.createObjectURL=blob=>{window.__csv=blob.text();return create(blob);};
    HTMLAnchorElement.prototype.click=function(){if(this.download)return;return click.call(this);};
   });
   await page.goto(base);await page.locator('#workspace').waitFor({state:'visible'});
   assert.equal(await page.locator('#rows tr').count(),216);
   assert.match(await page.locator('#cursor-date').textContent(),/2023-12/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal page overflow');
   await page.locator('#query').fill('central');assert.equal(await page.locator('.region:visible').count(),1);
   assert.equal(await page.locator('#rows tr').count(),72);
   await page.locator('#regions input:visible').uncheck();await page.locator('#empty').waitFor({state:'visible'});
   await page.locator('#clear').click();assert.equal(await page.locator('#rows tr').count(),216);
   await page.locator('#from').selectOption('2023');await page.locator('#to').selectOption('2023');
   assert.equal(await page.locator('#rows tr').count(),36);
   await page.locator('#prev').click();assert.equal(await page.locator('#cursor-date').textContent(),'2023-11');
   await page.locator('#cursor').focus();await page.keyboard.press('ArrowLeft');assert.equal(await page.locator('#cursor-date').textContent(),'2023-10');
   await page.locator('#sign').selectOption('positive');await page.locator('#sort').selectOption('high');
   assert.match(await page.locator('#rows tr').first().textContent(),/2023-11Niño 3\+2.33Above/);
   await page.locator('#export').click();const csv=await page.evaluate(()=>window.__csv);assert.match(csv,/2023-11,nino3,2.33,1981-2010,ERSST V6,NOAA PSL/);
   await page.locator('#from').selectOption('2025');
   await page.locator('#reset').click();assert.equal(await page.locator('#cursor-date').textContent(),'2023-12');
   await page.locator('#query').fill('no such region');await page.locator('#empty').waitFor({state:'visible'});
   assert.equal(errors.length,0,errors.join('\n'));await page.close();console.log('PASS browser width/motion',width,motion);
  }
  const page=await browser.newPage();await page.route('**/data/observations.json',route=>route.abort());await page.goto(base);await page.locator('#load-error').waitFor({state:'visible'});
  await page.unroute('**/data/observations.json');await page.locator('#retry').click();await page.locator('#workspace').waitFor({state:'visible'});assert.equal(await page.locator('#rows tr').count(),216);await page.close();console.log('PASS error recovery');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
