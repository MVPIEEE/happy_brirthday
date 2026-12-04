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
  await writeFile('/tmp/rose-qa-'+name+'.png',Buffer.from(image.data,'base64'));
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
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await call('Page.navigate',{url:base});
await wait(650);
await until("document.body.classList.contains('js')");
await shot('book-390');
assert.ok(await evaluate("document.querySelectorAll('.wish-object').length===10 && document.querySelectorAll('.memory-progress button').length===8"));
assert.ok(await evaluate("!document.documentElement.classList.contains('intro-locked')"));
await evaluate("document.querySelector('#open-book').click()");
await wait(1400);
await evaluate("document.querySelector('#break-glass').click()");
await wait(800);
await shot('shatter');
await go('#ink',.35);
await until("document.body.classList.contains('has-optics')");
await shot('ink-first');
// The ink chapter no longer swaps photos on scroll: both stay visible (front portrait + soft afterimage).
const inkState=()=>evaluate("JSON.stringify([...document.querySelectorAll('.ink-photo')].map(e=>Number(getComputedStyle(e).opacity)>0.05))");
assert.equal(await inkState(),'[true,true]');
await go('#ink',.99);
await shot('ink-second');
assert.equal(await inkState(),'[true,true]');
await go('#ink',.35);
await go('#memory-P04');
assert.ok(await evaluate("document.querySelector('#memory-P04').getBoundingClientRect().top<20"));
await shot('atelier-color');
await go('#memory-P05');

await shot('atelier-trace');
await go('#memory-P06');
await shot('atelier-thread');
await go('#rain');
await until("document.querySelector('#ink-canvas').classList.contains('rain-surface')");
await shot('rain');
await evaluate("document.querySelector('#clear-glass').click()");
assert.equal(await evaluate("document.querySelector('#clear-glass').getAttribute('aria-pressed')"),'true');
await go('#wishes');
await evaluate("document.querySelectorAll('.wish-object').forEach(d=>d.click())");
await until("!document.querySelector('#pressed-rose').hidden");
await shot('wishes');
await go('#letter');
await evaluate("document.querySelector('#envelope').click()");
assert.ok(await evaluate("!document.querySelector('#letter-paper').hidden"));
await shot('letter');
await go('#finale',.6);
await evaluate("document.querySelector('#candle').click()");
await wait(450);
await shot('finale');
assert.ok(await evaluate("document.querySelector('#finale').classList.contains('wished')"));
await evaluate("document.querySelector('#final-index').click()");
assert.ok(await evaluate("document.querySelector('#memory-index').open"));
await shot('index');
await evaluate("document.querySelector('#index-close').click();document.querySelector('#replay').click()");
assert.ok(await evaluate("!document.querySelector('#greeting').hidden===false && !document.querySelector('#book').classList.contains('opened') && document.querySelectorAll('.wish-object.is-found').length===0 && document.querySelector('#wish-letter').hidden && !document.querySelector('#finale').classList.contains('stage-greeting')"));
await evaluate("document.querySelector('#play').click()");
await wait(3000);
assert.ok(await evaluate("scrollY>0 && document.querySelector('#play').textContent==='Pause the story'"));
await call('Input.dispatchMouseEvent',{type:'mouseWheel',x:200,y:400,deltaX:0,deltaY:100});
await wait(300);
assert.equal(await evaluate("document.querySelector('#play').textContent"),'Play the story');
for(const width of [320,390,430,1440]){
 console.log('Reviewing every chapter at '+width+'px');
 await call('Emulation.setDeviceMetricsOverride',{width,height:width===1440?950:844,deviceScaleFactor:1,mobile:width!==1440});
 for(const [label,selector,progress] of [
  ['opening','#prologue',0],['ink','#ink',.9],
  ['pigment','#memory-P04',0],['graphite','#memory-P05',0],
  ['thread','#memory-P06',0],['rain','#rain',0],
  ['wishes','#wishes',0],['letter','#letter',.25],['finale','#finale',.5]
 ]){
  await go(selector,progress);
  assert.ok(await evaluate("document.documentElement.scrollWidth<=innerWidth"),label+' overflows at '+width);
  await shot(label+'-'+width);
 }

}
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await go('#ink',0);
assert.ok(await evaluate("!document.body.classList.contains('motion') && [...document.querySelectorAll('.ink-photo')].every(p=>getComputedStyle(p).clipPath==='none')"));
await evaluate("document.querySelector('#ink-canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");
await wait(500);
assert.ok(await evaluate("!document.body.classList.contains('has-optics')"));
assert.deepEqual(errors,[]);
console.log('Browser chapters, reverse ink, eight wishes, letter, candle, replay, tour takeover, mobile widths, desktop, reduced motion, and context loss passed.');
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await call('Emulation.setEmulatedMedia',{features:[]});
await call('Page.navigate',{url:base});
await wait(650);
await until("document.body.classList.contains('js')");
await go('#wishes');
await evaluate("document.querySelector('.wish-object').focus()");
await call('Input.dispatchKeyEvent',{type:'keyDown',key:' ',code:'Space',windowsVirtualKeyCode:32,text:' '});
await call('Input.dispatchKeyEvent',{type:'keyUp',key:' ',code:'Space',windowsVirtualKeyCode:32});
await until("!document.querySelector('#wish-letter').hidden");
assert.equal(await evaluate("document.activeElement.id"),'wish-letter-title','Focus moves into the opened wish');
assert.equal(await evaluate("document.querySelector('.wish-object').getAttribute('aria-expanded')"),'true');
await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
await until("document.querySelector('#wish-letter').hidden");
assert.ok(await evaluate("document.activeElement===document.querySelector('.wish-object')"),'Escape returns focus to the wish');
await evaluate("document.querySelectorAll('.wish-object').forEach(o=>o.click())");
await until("!document.querySelector('#pressed-rose').hidden");
await evaluate("document.querySelector('.wish-letter-close').click()");
await wait(600);
assert.ok(await evaluate("!document.querySelector('#pressed-rose').hidden"),'Visited wishes remain remembered');
await go('#letter');
await evaluate("document.querySelector('#envelope').click()");
assert.ok(await evaluate("!document.querySelector('#letter-paper').hidden"));
await go('#prologue');
const soundPoint=await evaluate("(()=>{const r=document.querySelector('#sound').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
await call('Input.dispatchMouseEvent',{type:'mousePressed',x:soundPoint[0],y:soundPoint[1],button:'left',clickCount:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:soundPoint[0],y:soundPoint[1],button:'left',clickCount:1});
await until("document.querySelector('#sound').getAttribute('aria-pressed')==='true'");
await evaluate("document.querySelector('#sound').click()");
await until("document.querySelector('#sound').getAttribute('aria-pressed')==='false'");
for(let i=0;i<8;i++){
 await evaluate("document.querySelectorAll('.memory-progress button')["+i+"].click()");
 await wait(850);
}
assert.ok(await evaluate("[...document.querySelectorAll('[data-portrait] .portrait-image')].every(i=>i.complete&&i.naturalWidth>0)"),'All eight originals decoded');
await call('Network.enable');
await call('Network.emulateNetworkConditions',{offline:false,latency:120,downloadThroughput:180000,uploadThroughput:90000});
await call('Page.navigate',{url:base});
await wait(650);
await until("document.body.classList.contains('js')",18000);
await until("document.querySelector('#plate .portrait-image').complete && document.querySelector('#plate .portrait-image').naturalWidth>0",18000);
await call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
const init=await call('Page.addScriptToEvaluateOnNewDocument',{source:"const nativeContext=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==='webgl2'?null:nativeContext.call(this,kind,...args)}"});
await call('Page.navigate',{url:base});
await wait(650);
await until("document.body.classList.contains('js')");
await go('#rain');
await wait(500);
console.log(await evaluate("({classes:document.body.className,loaded:document.querySelector('#window-frame .portrait-image').naturalWidth,gl:HTMLCanvasElement.prototype.getContext.toString().slice(0,150)})"));
await until("!document.body.classList.contains('has-optics') && document.querySelector('#window-frame .portrait-image').naturalWidth>0",12000);
await shot('no-webgl');
await call('Page.removeScriptToEvaluateOnNewDocument',{identifier:init.identifier});
assert.deepEqual(errors,[]);
await call('Emulation.setScriptExecutionDisabled',{value:true});
await call('Page.navigate',{url:base});
await wait(650);
await wait(1600);
await call('Emulation.setScriptExecutionDisabled',{value:false});
assert.ok(await evaluate("!document.body.classList.contains('js') && !document.querySelector('#letter-paper').hidden && document.querySelectorAll('.wish-object').length===10"));
console.log('Extended keyboard, remembered wishes, sound, all photo markers, slow loading, unavailable WebGL, and no-JS tests passed.');
await shot('no-js');
ws.close();
