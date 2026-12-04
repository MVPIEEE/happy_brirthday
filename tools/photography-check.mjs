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
  await writeFile('/home/goutham/Desktop/birthday/previews/integrated-portraits/'+name+'.png',Buffer.from(image.data,'base64'));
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
await call('Page.enable');
await call('Network.enable');
const requests=[];
ws.addEventListener('message',({data})=>{
 const event=JSON.parse(data);
 if(event.method==='Network.requestWillBeSent')requests.push(event.params.request.url);
});
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await call('Page.navigate',{url:'file:///home/goutham/Desktop/birthday/index.html'});
await wait(700);
await until("document.body.classList.contains('js')");
assert.equal(await evaluate("document.querySelectorAll('[data-portrait]').length"),8);
assert.equal(await evaluate("document.querySelectorAll('[data-art],figcaption,.portrait-modes').length"),0);
await evaluate("document.querySelector('#open-book').click()");
await wait(1400);
await evaluate("document.querySelector('#break-glass').click()");
await wait(750);
await screenshot('book-photo');
await go('#ink',.26);
await until("document.body.classList.contains('has-optics')");
await screenshot('organic-frame');
await go('#ink',.55);
await until("Number(document.querySelector('#portrait-weave').dataset.completedRows)>0");
const partial=await evaluate("Number(document.querySelector('#portrait-weave').dataset.completedRows)");
assert.ok(partial>0&&partial<216);
await screenshot('weaving-in-progress');
await go('#ink',1);
assert.equal(await evaluate("Number(document.querySelector('#portrait-weave').dataset.completedRows)"),216);
await screenshot('weaving-complete');
await go('#ink',.55);
assert.equal(await evaluate("Number(document.querySelector('#portrait-weave').dataset.completedRows)"),partial,'Reverse scroll must undo thread construction');
await go('#memory-P04');
await screenshot('torn-pigment');
await go('#memory-P05');
assert.equal(await evaluate("getComputedStyle(document.querySelector('#tracing')).backgroundColor"),'rgba(0, 0, 0, 0)');
assert.equal(await evaluate("getComputedStyle(document.querySelector('#tracing')).boxShadow"),'none');
await screenshot('quiet-graphite');
await go('#memory-P06');
await screenshot('textile-blend');
await go('#rain');
await evaluate("document.querySelector('#clear-glass').click()");
await screenshot('optical-window');
await go('#letter');
await evaluate("document.querySelector('#envelope').click()");
assert.ok(await evaluate("!document.querySelector('#letter-paper').hidden"));
await go('#finale',.4);
await screenshot('floral-finale');
await evaluate("document.querySelector('#candle').click()");
assert.ok(await evaluate("document.querySelector('#finale').classList.contains('wished')"));
for(const width of [320,430,1440]){
 await call('Emulation.setDeviceMetricsOverride',{width,height:width===1440?950:844,deviceScaleFactor:1,mobile:width!==1440});
 for(const [id,label,progress] of [
 ['#ink','weave',.9],['#memory-P04','pigment',0],['#memory-P05','graphite',0],
 ['#memory-P06','textile',0],['#rain','rain',0],['#finale','finale',.2]
 ]){
  await go(id,progress);
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),id+' horizontal overflow at '+width);
  await screenshot(label+'-'+width);
 }
}
await until("[...document.querySelectorAll('[data-portrait] .portrait-image')].every(i=>i.complete&&i.naturalWidth>0)");
await go('#prologue');
const sound=await evaluate("(()=>{const r=document.querySelector('#sound').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
await call('Input.dispatchMouseEvent',{type:'mousePressed',x:sound[0],y:sound[1],button:'left',clickCount:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:sound[0],y:sound[1],button:'left',clickCount:1});
await until("document.querySelector('#birthday-music').currentTime>.2");
await evaluate("document.querySelector('#sound').click()");
await wait(950);
assert.ok(await evaluate("document.querySelector('#birthday-music').paused"));
await evaluate("document.querySelector('#replay').click()");
assert.ok(await evaluate("!document.querySelector('#book').classList.contains('opened')"));
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await go('#ink');
assert.equal(await evaluate("getComputedStyle(document.querySelector('#portrait-weave')).display"),'none');
assert.equal(await evaluate("getComputedStyle(document.querySelector('[data-portrait=\"P03\"] .portrait-surfaces')).opacity"),'1');
await call('Page.navigate',{url:'file:///home/goutham/Desktop/birthday/dist/index.html'});
await wait(700);
await until("document.body.classList.contains('js')");
assert.equal(await evaluate("document.querySelectorAll('[data-portrait]').length"),8);
assert.ok(!requests.some(url=>/^https?:/.test(url)));
assert.deepEqual(errors,[]);
console.log('Eight integrated portraits; no captions or treatment menus; organic frame, real incremental/reversible weaving, borderless graphite, all viewports, glass, music, letter, candle, replay, reduced motion and direct offline opening passed.');
ws.close();
