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
  await writeFile('/home/goutham/Desktop/birthday/previews/birthday-details/'+name+'.png',Buffer.from(image.data,'base64'));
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
const pageRequests=[];
ws.addEventListener('message',({data})=>{
 const message=JSON.parse(data);
 if(message.method==='Network.requestWillBeSent')pageRequests.push(message.params.request.url);
});
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await call('Page.navigate',{url:'file:///home/goutham/Desktop/birthday/index.html'});
await wait(700);
await until("document.body.classList.contains('js')");
assert.equal(await evaluate("document.querySelectorAll('[data-portrait]').length"),8);
assert.equal(await evaluate("document.querySelectorAll('.birthday-decoration').length"),12);
await screenshot('opening-mobile');
await evaluate("document.querySelector('.birthday-cake').click()");
assert.ok(await evaluate("document.querySelector('#birthday-surprise').open"));
assert.ok(await evaluate("!document.querySelector('#book').classList.contains('opened')"),'Cake surprise must not trigger book opening');
await screenshot('cake-surprise');
await evaluate("document.querySelector('#birthday-surprise button').click();document.querySelector('#open-book').click()");
await wait(1400);
await evaluate("document.querySelector('#break-glass').click()");
await go('#ink',.65);
await screenshot('balloon-idle-mobile');
await evaluate("document.querySelector('.birthday-balloon').click()");
assert.equal(await evaluate("document.querySelector('.birthday-balloon').getAttribute('aria-pressed')"),'true');
assert.ok(await evaluate("document.querySelectorAll('#romance-layer svg').length>0"));
await screenshot('balloon-mobile');
await go('#memory-P04');
await screenshot('gift-margin');
const giftPoint=await evaluate("(()=>{const r=document.querySelector('.birthday-gift').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()");
await call('Input.dispatchMouseEvent',{type:'mousePressed',x:giftPoint[0],y:giftPoint[1],button:'left',clickCount:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:giftPoint[0],y:giftPoint[1],button:'left',clickCount:1});
assert.ok(await evaluate("document.querySelector('#birthday-surprise-message').textContent.includes('wishing and working')"));
await screenshot('gift-surprise');
await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
await until("!document.querySelector('#birthday-surprise').open");
await go('#memory-P05');
await screenshot('party-hat');
await go('#rain');
await evaluate("document.querySelector('.birthday-wish-charm').click()");
assert.ok(await evaluate("document.querySelector('#birthday-surprise-message').textContent.includes('difficult day')"));
await evaluate("document.querySelector('#birthday-surprise button').click()");
await screenshot('rain-floral');
await go('#wishes');
await evaluate("document.querySelector('.birthday-pull-ribbon').click()");
assert.ok(await evaluate("document.querySelectorAll('#romance-layer svg[data-kind=petal]').length>0"));
await screenshot('ribbon-celebration');
const ribbon=await evaluate("(()=>{const r=document.querySelector('.birthday-pull-ribbon').getBoundingClientRect();return [r.left+r.width/2,r.top+10]})()");
await call('Input.dispatchMouseEvent',{type:'mousePressed',x:ribbon[0],y:ribbon[1],button:'left',clickCount:1});
await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:ribbon[0],y:ribbon[1]+38,button:'left',buttons:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:ribbon[0],y:ribbon[1]+38,button:'left',clickCount:1});
assert.ok(await evaluate("document.querySelector('#birthday-decoration-status').textContent.includes('celebration')"));
await go('#letter');
await screenshot('cupcake-letter');
await evaluate("document.querySelector('.birthday-cupcake').click()");
assert.ok(await evaluate("document.querySelector('#birthday-surprise-message').textContent.includes('reason to smile')"));
await evaluate("document.querySelector('#birthday-surprise button').click();document.querySelector('#envelope').click()");
assert.ok(await evaluate("!document.querySelector('#letter-paper').hidden"));
for(const width of [320,390,430,1440]){
 await call('Emulation.setDeviceMetricsOverride',{width,height:width===1440?950:844,deviceScaleFactor:1,mobile:width!==1440});
 for(const chapter of ['#prologue','#ink','#memory-P04','#memory-P05','#rain','#wishes','#letter','#finale']){
  await go(chapter,chapter==='#ink'?.7:0);
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),chapter+' overflows at '+width);
 }
 await screenshot('finale-'+width);
}
await evaluate("document.querySelector('#candle').click()");
assert.ok(await evaluate("document.querySelector('#finale').classList.contains('wished')"));
await evaluate("document.querySelector('#replay').click()");
assert.ok(await evaluate("!document.querySelector('.birthday-balloon').classList.contains('is-popped') && !document.querySelector('.birthday-gift').classList.contains('is-open')"));
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
assert.equal(await evaluate("getComputedStyle(document.querySelector('.birthday-balloon>svg')).animationName"),'none');
await evaluate("document.querySelector('.birthday-cake').click()");
assert.ok(await evaluate("document.querySelector('#birthday-surprise').open"));
assert.ok(!pageRequests.some(url=>/^https?:/.test(url)));
assert.deepEqual(errors,[]);
console.log('Birthday decorations, balloon hearts, gift/cupcake/wish-card notes, pull/tap ribbon, Escape, replay, all chapter layouts, reduced motion, and direct-file offline execution passed.');
ws.close();
