import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve,ms));
let tabs;
for (let i=0;i<45;i++) {
  try { tabs = await (await fetch('http://127.0.0.1:9223/json/list')).json(); break; }
  catch { await wait(250); }
}
assert.ok(tabs,'Chromium DevTools did not start');
const ws = new WebSocket(tabs.find(tab => tab.type === 'page' && !tab.url.startsWith('chrome-extension:')).webSocketDebuggerUrl);
await new Promise((resolve,reject) => { ws.onopen=resolve; ws.onerror=reject; });
let id=0;
const pending=new Map();
const errors=[];
ws.onmessage=({data}) => {
  const msg=JSON.parse(data);
  if (msg.method==='Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails);
  if (msg.method==='Runtime.consoleAPICalled') console.log(msg.params.args.map(a=>a.description || a.value).join(' '));
  if (pending.has(msg.id)) {
    const {resolve,reject}=pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(Error(msg.error.message));
    else resolve(msg.result);
  }
};
function call(method,params={}) {
  const n=++id;
  return new Promise((resolve,reject) => {
    pending.set(n,{resolve,reject});
    ws.send(JSON.stringify({id:n,method,params}));
  });
}
async function evaluate(expression) {
  const answer=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if (answer.exceptionDetails) throw Error(answer.exceptionDetails.exception?.description ?? answer.exceptionDetails.text);
  return answer.result.value;
}
async function screenshot(name) {
  const image=await call('Page.captureScreenshot',{format:'png'});
  await writeFile('/home/goutham/Desktop/birthday/previews/after-enhancement/'+name+'.png',Buffer.from(image.data,'base64'));
}
const base='http://127.0.0.1:4173/';
async function until(expression, timeout=9000){
 const end=Date.now()+timeout;
 while(Date.now()<end){
  if(await evaluate(expression))return;
  await wait(180);
 }
 throw Error('Timed out '+expression+' '+JSON.stringify(errors));
}
async function shot(name){await screenshot('rose-'+name);}
async function go(id,progress=0){
 await evaluate(`(()=>{const e=document.querySelector('${id}');const stage=e.querySelector('.ink-stage');window.scrollTo({top:e.getBoundingClientRect().top+scrollY+Math.max(0,e.offsetHeight-(stage?.offsetHeight||innerHeight))*${progress},behavior:'instant'});})()`);
 await wait(800);
}
await call('Runtime.enable');
await call('Emulation.setEmulatedMedia',{features:[]});
await call('Page.enable');
await call('Network.enable');
const requests=[];
ws.addEventListener('message',({data})=>{
 const message=JSON.parse(data);
 if(message.method==='Network.requestWillBeSent')requests.push(message.params.request.url);
});
const fileURL='file:///home/goutham/Desktop/birthday/index.html';
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await call('Page.navigate',{url:fileURL});
await wait(700);
await until("document.body.classList.contains('js')");
assert.equal(await evaluate("document.querySelectorAll('[data-portrait]').length"),8);
assert.equal(await evaluate("document.querySelectorAll('[data-art]').length"),0);
assert.equal(await evaluate("getComputedStyle(document.body).getPropertyValue('--wine').trim()"),'#792b42');
await screenshot('opening-mobile');
await evaluate("document.querySelector('#open-book').click()");
await wait(1500);
await evaluate("document.querySelector('#break-glass').click()");
await wait(550);
await screenshot('glass-shatter');

await go('#ink',.4);
await until("document.body.classList.contains('has-optics')");
await screenshot('ink-mobile');
await go('#ink',.96);
assert.equal(await evaluate("document.querySelector('[data-ink-photo=\"1\"]').style.getPropertyValue('--reveal')"),'1');
await go('#ink',.3);
assert.equal(await evaluate("document.querySelector('[data-ink-photo=\"1\"]').style.getPropertyValue('--reveal')"),'0');
await go('#memory-P04');
await screenshot('atelier-mobile');

await wait(850);
await screenshot('graphite-mobile');
await go('#memory-P05');

await go('#memory-P06');
await screenshot('textile-mobile');
await go('#rain');
await until("document.querySelector('#ink-canvas').classList.contains('rain-surface')");

await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:200,y:600});
await screenshot('rain-mobile');
await evaluate("document.querySelector('#clear-glass').click()");
assert.equal(await evaluate("document.querySelector('#clear-glass').getAttribute('aria-pressed')"),'true');
await go('#atelier');
await evaluate("document.querySelector('#hanging-heart').click()");
assert.ok(await evaluate("!document.querySelector('#secret-note').hidden"));
await screenshot('hanging-note');
await go('#wishes');
await evaluate("document.querySelectorAll('.wish-slip').forEach(d=>d.open=true)");
await until("!document.querySelector('#pressed-rose').hidden");
assert.equal(await evaluate("document.querySelector('#wish-heart').style.getPropertyValue('--heart-progress')"),'1');
await wait(1100);
await screenshot('wishes-mobile');
await go('#letter');
await screenshot('letter-mobile');
await evaluate("document.querySelector('#folded-wish').click()");
assert.ok(await evaluate("!document.querySelector('#hidden-wish').hidden"));
await evaluate("document.querySelector('#envelope').click();document.querySelector('#letter-paper').scrollIntoView({behavior:'instant'})");
await wait(800);
await screenshot('letter-open-mobile');
await go('#finale',.8);
await evaluate("document.querySelector('#candle').click()");
await wait(500);
await screenshot('finale-mobile');
assert.ok(await evaluate("document.querySelector('#finale').classList.contains('wished')"));
await evaluate("document.querySelectorAll('.portrait-image').forEach(i=>i.loading='eager')");
await until("[...document.querySelectorAll('.portrait-image')].every(i=>i.complete&&i.naturalWidth>0)",15000);
assert.ok(!requests.some(url=>/^https?:/.test(url)),'Direct opening must make no internet requests');
for(const width of [320,430,1440]){
 await call('Emulation.setDeviceMetricsOverride',{width,height:width===1440?950:844,deviceScaleFactor:1,mobile:width!==1440});
 await go('#prologue');
 assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),'Opening overflow at '+width);
 await screenshot('opening-'+width);
 await go('#memory-P04');
 assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),'Atelier overflow at '+width);
 await screenshot('atelier-'+width);
 for(const section of ['#rain','#wishes','#letter','#finale']){
  await go(section);
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),section+' overflow at '+width);
 }

}
await go('#prologue');
const point=await evaluate("(()=>{const r=document.querySelector('#sound').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
await call('Input.dispatchMouseEvent',{type:'mousePressed',x:point[0],y:point[1],button:'left',clickCount:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:point[0],y:point[1],button:'left',clickCount:1});
await until("document.querySelector('#sound').getAttribute('aria-pressed')==='true'");
await until("document.querySelector('#birthday-music').currentTime>.2",10000);
await wait(900);
assert.ok(await evaluate("document.querySelector('#birthday-music').volume>.1 && document.querySelector('#birthday-music').loop"));
await go('#letter');
await wait(1000);
assert.ok(await evaluate("document.querySelector('#birthday-music').volume<.06"));
await evaluate("document.querySelector('#sound').click()");
await wait(950);
assert.ok(await evaluate("document.querySelector('#birthday-music').paused"));
await evaluate("document.querySelector('#replay').click()");
assert.ok(await evaluate("!document.querySelector('#book').classList.contains('opened') && document.querySelector('#hidden-wish').hidden"));
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await go('#ink',0);
assert.ok(await evaluate("!document.body.classList.contains('motion')"));
await call('Page.navigate',{url:'file:///home/goutham/Desktop/birthday/dist/index.html'});
await wait(800);
await until("document.body.classList.contains('js')");
assert.equal(await evaluate("document.querySelectorAll('[data-portrait]').length"),8);
assert.deepEqual(errors,[]);
console.log('Direct root and production files, 8 pencil/graphite/original threads, all interactions, music playback/fades, mobile/desktop layouts, reduced motion and no internet requests passed.');
ws.close();
