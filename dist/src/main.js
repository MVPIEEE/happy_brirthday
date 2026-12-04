import {birthday} from './settings.js';
import {createSurface} from './renderer.js';
import {photoManifest,weaveTexture} from './embedded.js';
import {makeWeaving} from './weaving.js';
import {makeWishGarden} from './wish-garden.js';
import {makePageChrome} from './chrome.js';
import {plateFragments,drawPlate} from './fragments.js';
import {makeAudio} from './audio.js';
import {makeTour} from './tour.js';
import {makeRomance} from './romance.js';
import {makeBirthdayDecor} from './birthday-decor.js';
import {makeBirthdayPoppers,paintBirthdayPoppers,celebrationDuration} from './celebrate.js';

const $=(selector)=>document.querySelector(selector);
const body=document.body;
const chapters=[...document.querySelectorAll('.chapter')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-width:760px)');
const audio=makeAudio(birthday.sound);
const tour=makeTour();
const romance=makeRomance(reduced,compact);
let birthdayDecor;
const portraits=[...document.querySelectorAll('[data-portrait]')];
const optics=$('#ink-canvas');
const plate=$('#plate-glass');
const particles=$('#particles');
const particleContext=particles.getContext('2d');
const inkStage=$('.ink-stage');
const windowFrame=$('#window-frame');
const rainImage=windowFrame.querySelector('img');
const play=$('#play');
const envelope=$('#envelope');
const paper=$('#letter-paper');
const index=$('#memory-index');
const indexLinks=[...document.querySelectorAll('#memory-links a')];
const markers=[];
const chapterNames=['The unopened book','The river of ink','The atelier','Rain on a window','A garden of wishes','The letter','The last page'];
const pointer=[.72,.72];
const impact=[.5,.5];
let pieces=plateFragments(compact.matches);
const openedWishes=new Set();
let photos=[];
let frame=0;
let previous=0;
let quality=1;
let average=16;
let samples=0;
let active=0;
let opened=false;
let shattered=false;
let fractureStart=0;
let wishedAt=0;
let rippleAt=-10000;
let clear=false;
let surface;
let loadingSurface=false;
let opticalScene=-1;
let audioEnabled=false;
let poppers=[];
let guidedY=window.scrollY;
let metrics=[];
let layoutDirty=true;

Object.entries(birthday.palette).forEach(([key,value])=>body.style.setProperty('--'+key,value));
document.querySelectorAll('[data-recipient]').forEach((node)=>{node.textContent=birthday.recipient;});
$('#opening').textContent=birthday.opening;
$('#dedication').textContent=birthday.dedication;
$('#sender').textContent=birthday.sender;
$('.salutation').textContent=birthday.salutation || 'Dear '+birthday.recipient+',';
$('#final-message').textContent=birthday.final;
$('#letter-body').replaceChildren(...birthday.letter.map((text)=>{
 const p=document.createElement('p');p.textContent=text;return p;
}));
if(birthday.date) {
  const date = document.createElement('time');
  date.dateTime = birthday.date;
  date.textContent = birthday.date;
  $('.opening-note').append(date);
}
let garden=null;

const progress=document.createElement('div');
progress.className='memory-progress';
progress.setAttribute('aria-label','Go to a photograph');
$('.story-controls').append(progress);
indexLinks.forEach((link,i)=>{
 const button=document.createElement('button');
 button.type='button';
 button.setAttribute('aria-label','View photograph '+(i+1));
 button.innerHTML='<span aria-hidden="true"></span>';
 button.addEventListener('click',()=>visitMemory(i));
 progress.append(button);
 markers.push(button);
 link.addEventListener('click',(event)=>{
  event.preventDefault();index.close();visitMemory(i);
 });
});
photos=photoManifest;
const weaving=makeWeaving($('#portrait-weave'),weaveTexture,()=>{
 document.querySelector('[data-portrait="P03"]').classList.add('weaving-ready');
 requestFrame();
});



function requestFrame(){
 if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);
}
function pause(){
 tour.stop();play.textContent='Play the story';
}
// Music begins with the first deliberate tap on the gift (browsers allow audio then).
// If she has already chosen silence, or playback fails, the page simply stays quiet.
let musicChosen=false;
function startMusicOnce(){
 if(musicChosen||audioEnabled)return;
 musicChosen=true;
 audio.setEnabled(true,active).then((on)=>{
  audioEnabled=on;
  $('#sound').textContent=on?'Sound on':'Sound off';
  $('#sound').setAttribute('aria-pressed',String(on));
 }).catch(()=>{});
}
function openBook(){
 startMusicOnce();
 if(opened)return;
 opened=true;
 $('#book').classList.add('opened');
 $('#open-book').hidden=true;
 $('#break-glass').hidden=false;
 requestFrame();
 audio.cue(1);
}
function shatter(event={}){
 if(!opened){openBook();return;}
 if(shattered)return;
 const bounds=plate.getBoundingClientRect();
 const point=event.detail>0;
 impact[0]=point?Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width)):.5;
 impact[1]=point?Math.max(0,Math.min(1,(event.clientY-bounds.top)/bounds.height)):.5;
 shattered=true;fractureStart=performance.now();
 $('#break-glass').hidden=true;
 $('#greeting').hidden=false;
 audio.cue(1);requestFrame();
}
function visitMemory(i){
 pause();
 if(i===0){openBook();shatter();}
 if(i===1||i===2){
  if(layoutDirty)measure();
  if(reduced.matches){
   document.querySelectorAll('.ink-photo')[i-1].scrollIntoView({block:'center',behavior:'instant'});
   return;
  }
  const height=$('#ink').offsetHeight-inkStage.offsetHeight;
  window.scrollTo({top:$('#ink').offsetTop+height*(i===1?.42:1),behavior:reduced.matches?'instant':'smooth'});
 }else{
  const target=document.querySelector(indexLinks[i].hash);
  target?.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'center'});
 }
}
function measure(){
 metrics=chapters.map((section)=>({top:section.offsetTop,height:section.offsetHeight}));
 const width=document.querySelector('main').clientWidth;
 const fullHeight=document.querySelector('main').offsetHeight;
 const thread=$('#story-thread');
 thread.setAttribute('viewBox','0 0 '+width+' '+fullHeight);
 const anchors=chapters.map((section,i)=>[
  width*(i%2?.045:.025), section.offsetTop+Math.min(110,section.offsetHeight*.1),
 ]);
 let path='M'+anchors[0].join(' ');
 for(let i=1;i<anchors.length;i++){
  const [x,y]=anchors[i];
  const [priorX,priorY]=anchors[i-1];
  const middle=(priorY+y)/2;
  path+=' C'+priorX+' '+middle+' '+x+' '+middle+' '+x+' '+y;
 }
 $('#thread-path').setAttribute('d',path);
 layoutDirty=false;
}
function setOpticalScene(scene){
 if(opticalScene===scene)return;
 opticalScene=scene;
 if(scene===1){
  windowFrame.append(optics);
  optics.classList.add('rain-surface');
 }else{
  inkStage.append(optics);
  optics.classList.remove('rain-surface');
  optics.style.removeProperty('height');
 }
 if(!surface&&!loadingSurface){
  loadingSurface=true;
  createSurface(optics,rainImage.currentSrc||rainImage.src).then((result)=>{
   surface=result;
   body.classList.toggle('has-optics',Boolean(surface));
   windowFrame.classList.toggle('no-optics',!surface);
   requestFrame();
  }).catch((error)=>console.warn('Static optical fallback is active.',error)).finally(()=>{loadingSurface=false;});
 }
}
function markCurrentPhoto(id){
 markers.forEach((marker,i)=>{
  const current=photos[i]?.id===id;
  if(current)marker.setAttribute('aria-current','true');
  else marker.removeAttribute('aria-current');
  if(current) indexLinks[i].setAttribute('aria-current','true');
  else indexLinks[i].removeAttribute('aria-current');
 });
}
function tick(now){
 frame=0;
 if(layoutDirty)measure();
 if(tour.playing){
  const next=tour.step(now,window.scrollY);
  if(next!==undefined){window.scrollTo({top:next,behavior:'instant'});guidedY=window.scrollY;}
  if(!tour.playing)play.textContent='Play the story';
 }
 const nextChapter=Math.max(0,metrics.findLastIndex((metric)=>metric.top<window.scrollY+innerHeight*.45));
 if(nextChapter!==active){
  active=nextChapter;
  $('#chapter-label').textContent=chapterNames[active];
  audio.cue(active);
  if(active>=4)pause();
 }
 const delta=now-previous;
 if(previous&&delta>1&&delta<150){
  average+=(delta-average)*.05;samples++;
  if(samples%90===0&&average>29)quality=Math.max(.55,quality*.85);
 }
 previous=now;
 const time=reduced.matches?0:now/1000;
 const density=Math.min(devicePixelRatio||1,compact.matches?1:birthday.motion.pixelRatio)*quality;
 const romanticMotion=romance.tick(now,active);
 birthdayDecor?.update();
 portraits.forEach((portrait)=>{
  const bounds=portrait.getBoundingClientRect();
  const reveal=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.96-bounds.top)/(innerHeight*.32)));
  portrait.style.setProperty('--portrait-reveal',reveal);
  const drift=reduced.matches?0:Math.max(-16,Math.min(16,bounds.top*(portrait.dataset.portrait==='P05'?.035:.018)));
  portrait.style.setProperty('--photo-depth',drift+'px');
 });
 document.querySelectorAll('.facial-contour').forEach((contour)=>{
  const bounds=contour.parentElement.getBoundingClientRect();
  const amount=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.88-bounds.top)/(innerHeight*.7)));
  contour.style.setProperty('--contour',amount);
  contour.style.setProperty('--contour-shift',reduced.matches?0:Math.max(-15,Math.min(15,bounds.top*.025)));
 });
 chapters.forEach((chapter)=>{
  const bounds=chapter.getBoundingClientRect();
  chapter.style.setProperty('--type-reveal',reduced.matches?1:Math.max(0,Math.min(1,(innerHeight-bounds.top)/(innerHeight*.4))));
 });
 $('#finale').style.setProperty('--final-open',reduced.matches?1:Math.max(0,Math.min(1,(innerHeight-metrics[6].top+window.scrollY)/(innerHeight*.7))));
 const elapsed=shattered?(now-fractureStart)/1000:-1;
 if(active===0){
  drawPlate(plate,pieces,elapsed,impact,reduced.matches);
  $('#book').classList.toggle('shattered',shattered&&elapsed>2.6);
 }

 let inkProgress=0;
 if(active===1){
  // No pinning: the ribbon draws as the chapter travels through the viewport, so scrolling never stalls.
  const inkTop=$('#ink').getBoundingClientRect().top;
  inkProgress=Math.max(0,Math.min(1,(innerHeight*.9-inkTop)/(innerHeight*1.1)));
  const organic=document.querySelector('[data-portrait="P02"]');
  const woven=document.querySelector('[data-portrait="P03"]');
  // Both portraits stay put: standing photo in front, seated one as a soft afterimage.
  const settle=reduced.matches?1:Math.max(0,Math.min(1,inkProgress*3+.35));
  organic.style.setProperty('--organic-opacity',1);
  organic.style.setProperty('--settle',settle);
  woven.style.setProperty('--woven-opacity',1);
  woven.style.setProperty('--settle',settle);
  inkStage.style.setProperty('--echo-shift',(inkProgress*20-10)+'px');
  setOpticalScene(0);
  if(surface)surface.draw({time,progress:inkProgress,pointer,strength:0,density,scene:0});
  inkStage.style.setProperty('--ink-progress',inkProgress);
  markCurrentPhoto('P02');
 }else if(active===3){
  setOpticalScene(1);
  optics.style.height=rainImage.offsetHeight+'px';
  const pulse=Math.max(0,1-(now-rippleAt)/2400);
  const settled=clear?0:pulse*.72;
  surface?.setMode('original');
  if(surface)surface.draw({time,progress:0,pointer,strength:reduced.matches?0:settled,density,scene:1,pulse});
  markCurrentPhoto('P08');
 }else if(active===0)markCurrentPhoto('P01');
 else if(active===6)markCurrentPhoto('P04');

 if(active===2){
  for(const [i,spread]of[...document.querySelectorAll('.spread')].entries()){
   const bounds=spread.getBoundingClientRect();
   const amount=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.88-bounds.top)/(innerHeight*.5)));
   spread.style.setProperty('--study',amount);
   spread.style.setProperty('--stitch',amount);
   if(bounds.top<innerHeight*.55&&bounds.bottom>innerHeight*.3)markCurrentPhoto(['P07','P05','P06'][i]);

  }
 }
 if(active===5){
  const heading=$('.letter-heading');
  const bounds=heading.getBoundingClientRect();
  const writing=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.85-bounds.top)/(innerHeight*.5)));
  heading.style.setProperty('--handwriting',writing);
 }
 const age=wishedAt?(now-wishedAt)/1000:0;
 const celebrate=active===6&&age>0&&age<celebrationDuration&&!reduced.matches;
 particles.hidden=!celebrate;
 if(celebrate&&particleContext){
  const d=Math.min(devicePixelRatio||1,1.5);
  particles.width=Math.round(innerWidth*d);particles.height=Math.round(innerHeight*d);
  particleContext.setTransform(d,0,0,d,0,0);
  paintBirthdayPoppers(particleContext,poppers,age,innerWidth,innerHeight,compact.matches);
 }
 if(!reduced.matches&&((surface&&(active===1||active===3))||(active===0&&elapsed>0&&elapsed<2.7)||celebrate||tour.playing||romanticMotion))requestFrame();
}
function setMotion(){
 body.classList.toggle('motion',!reduced.matches);
 play.hidden=reduced.matches;
 if(reduced.matches){
  weaving.draw(1);
  romance.clear();
  pause();
  paper.hidden=false;
  envelope.setAttribute('aria-expanded','true');
  $('.envelope-label').textContent='With love';
 }
 layoutDirty=true;requestFrame();
}
function reset(){
 pause();romance.clear();birthdayDecor?.reset();index.close();
 $('#secret-note').hidden=true;
 $('#hanging-heart').setAttribute('aria-expanded','false');
 $('#hidden-wish').hidden=true;
 $('#folded-wish').setAttribute('aria-expanded','false');
 opened=false;shattered=false;fractureStart=0;wishedAt=0;clear=false;
 $('#book').classList.remove('opened','shattered');
 openedWishes.clear();
 pieces=plateFragments(compact.matches);
 $('#open-book').hidden=false;
 $('#break-glass').hidden=$('#greeting').hidden=$('#final-greeting').hidden=true;
 finaleTimers.splice(0).forEach(clearTimeout);
 $('#finale').classList.remove('wished','stage-poppers','stage-balloons','stage-ribbon','stage-portrait','stage-greeting');
 $('#finale').style.setProperty('--garden','0');
 $('#candle').removeAttribute('aria-disabled');
 $('#candle-label').textContent='Make a wish, then blow out the candles';
 $('#envelope').setAttribute('aria-expanded','false');
 $('.envelope-label').textContent='Break the seal';
 paper.hidden=!reduced.matches;
 if(reduced.matches){envelope.setAttribute('aria-expanded','true');$('.envelope-label').textContent='With love';}
 garden?.reset();
 $('#clear-glass').textContent='Clear the glass';
 $('#clear-glass').setAttribute('aria-pressed','false');
 window.scrollTo({top:0,behavior:'instant'});
 $('#open-book').focus({preventScroll:true});
 layoutDirty=true;requestFrame();
}
$('#open-book').addEventListener('click',openBook);
$('#break-glass').addEventListener('click',shatter);
$('#book').addEventListener('click',(event)=>{
 if(!opened)openBook();else shatter(event);
});
play.addEventListener('click',()=>{
 if(tour.playing){pause();return;}
 if(window.scrollY>=$('#wishes').offsetTop){
  window.scrollTo({top:0,behavior:'instant'});
 }
 if(!opened)openBook();
 if(!shattered)shatter();
 tour.start(performance.now()+2000,window.scrollY,chapters);
 guidedY=window.scrollY;play.textContent='Pause the story';requestFrame();
});
$('#clear-glass').addEventListener('click',()=>{
 pause();clear=!clear;
 $('#clear-glass').textContent=clear?'Let the rain return':'Clear the glass';
 $('#clear-glass').setAttribute('aria-pressed',String(clear));
 requestFrame();
});
function moveLens(event){
 if(event.pointerType==='touch'&&event.type==='pointermove'&&!event.buttons)return;
 const bounds=rainImage.getBoundingClientRect();
 pointer[0]=Math.max(.05,Math.min(.95,(event.clientX-bounds.left)/bounds.width));
 pointer[1]=Math.max(.05,Math.min(.95,(event.clientY-bounds.top)/bounds.height));
 rippleAt=performance.now();requestFrame();
}
windowFrame.addEventListener('pointerdown',moveLens);
windowFrame.addEventListener('pointermove',moveLens,{passive:true});
envelope.addEventListener('click',()=>{
 pause();
 envelope.setAttribute('aria-expanded','true');
 $('.envelope-label').textContent='With love';
 paper.hidden=false;layoutDirty=true;
 audio.cue(5);
});
// The finale is choreographed: candles go out one by one, then the celebration builds in stages.
const finaleTimers=[];
function stage(delay,fn){finaleTimers.push(setTimeout(fn,reduced.matches?0:delay));}
$('#candle').addEventListener('click',()=>{
 if(wishedAt)return;
 pause();
 const finale=$('#finale');
 const delay=reduced.matches?0:900;
 wishedAt=performance.now()+delay;
 finale.classList.add('wished');
 $('#candle').setAttribute('aria-disabled','true');
 $('#candle-label').textContent='Your wish is on its way';
 audio.cue(6);
 stage(900,()=>{poppers=makeBirthdayPoppers(compact.matches);finale.classList.add('stage-poppers');requestFrame();});
 stage(1300,()=>finale.classList.add('stage-balloons'));
 stage(1700,()=>{const cake=$('.cake-art').getBoundingClientRect();romance.burst(cake.left+cake.width/2,cake.top+cake.height*.3,12);requestFrame();});
 stage(2000,()=>{finale.classList.add('stage-ribbon');finale.style.setProperty('--garden','1');});
 stage(2600,()=>{for(let i=0;i<4;i++)romance.scatter(innerWidth*(.15+i*.23),innerHeight*.12,7);finale.classList.add('stage-portrait');requestFrame();});
 stage(3300,()=>{$('#final-greeting').hidden=false;finale.classList.add('stage-greeting');layoutDirty=true;requestFrame();
  $('#final-greeting').scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});});
});
$('#replay').addEventListener('click',reset);
function showIndex(){pause();index.showModal();}
$('#index-open').addEventListener('click',showIndex);
$('#final-index').addEventListener('click',showIndex);
$('#index-close').addEventListener('click',()=>index.close());
index.addEventListener('click',(event)=>{
 const bounds=index.getBoundingClientRect();
 if(event.target===index&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom))index.close();
});
$('#sound').addEventListener('click',async()=>{
 musicChosen=true;
 try{
  audioEnabled=await audio.setEnabled(!audioEnabled,active);
  $('#sound').textContent=audioEnabled?'Sound on':'Sound off';
  $('#sound').setAttribute('aria-pressed',String(audioEnabled));
 }catch{$('#sound').textContent='Sound unavailable';}
});
document.addEventListener('click',(event)=>{
 const link=event.target.closest('a[href^="#"]');
 if(link)pause();
});
document.addEventListener('focusin',(event)=>{
 if(event.target.closest('#wishes,#letter,#finale'))pause();
});
for(const name of['wheel','touchstart','pointerdown'])window.addEventListener(name,(event)=>{
 if(event.target!==play)pause();
},{passive:true});
window.addEventListener('keydown',(event)=>{
 if(event.target===play)return;
 if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape',' '].includes(event.key))pause();
});
window.addEventListener('scroll',()=>{
 if(tour.playing&&Math.abs(window.scrollY-guidedY)>3)pause();
 requestFrame();
},{passive:true});
window.addEventListener('resize',()=>{layoutDirty=true;pause();requestFrame();});
reduced.addEventListener('change',setMotion);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  pause();cancelAnimationFrame(frame);frame=0;previous=0;
  audio.visibility(true);
  audioEnabled=false;
  $('#sound').textContent='Sound off';
  $('#sound').setAttribute('aria-pressed','false');
 }
 else requestFrame();
});
optics.addEventListener('webglcontextlost',(event)=>{
 event.preventDefault();surface=null;optics.style.opacity='0';body.classList.remove('has-optics');
});
optics.addEventListener('webglcontextrestored',()=>{
 opticalScene=-1;loadingSurface=false;setOpticalScene(active===3?1:0);
});
window.addEventListener('pagehide',(event)=>{if(!event.persisted)surface?.dispose();});
window.addEventListener('pageshow',requestFrame);
$('#book').addEventListener('pointermove',(event)=>{
 if(reduced.matches)return;
 const bounds=$('#book').getBoundingClientRect();
 $('#book').style.setProperty('--book-x',((event.clientX-bounds.left)/bounds.width-.5)*5+'deg');
 $('#book').style.setProperty('--book-y',(.5-(event.clientY-bounds.top)/bounds.height)*4+'deg');
},{passive:true});
$('#book').addEventListener('pointerleave',()=>{
 $('#book').style.setProperty('--book-x','0deg');
 $('#book').style.setProperty('--book-y','0deg');
});
const upcoming=new IntersectionObserver((entries)=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  entry.target.querySelectorAll('img').forEach((image)=>{
   image.loading='eager';
   image.decode?.().catch(()=>{});
  });
  upcoming.unobserve(entry.target);
 }
},{rootMargin:'350px'});
chapters.forEach((chapter)=>upcoming.observe(chapter));
new ResizeObserver(()=>{layoutDirty=true;requestFrame();}).observe(document.querySelector('main'));
$('#hanging-heart').addEventListener('click',()=>{
 const show=$('#secret-note').hidden;
 $('#secret-note').hidden=!show;
 $('#hanging-heart').setAttribute('aria-expanded',String(show));
 const bounds=$('#hanging-heart').getBoundingClientRect();
 romance.burst(bounds.left+24,bounds.bottom,5);
 requestFrame();
});
$('#folded-wish').addEventListener('click',()=>{
 const show=$('#hidden-wish').hidden;
 $('#hidden-wish').hidden=!show;
 $('#folded-wish').setAttribute('aria-expanded',String(show));
 layoutDirty=true;
 requestFrame();
});
window.addEventListener('pointerdown',(event)=>{romance.touch(event);requestFrame();},{passive:true});
makePageChrome({reduced,isPlaying:()=>tour.playing});
garden=makeWishGarden({root:$('#wishes'),wishes:birthday.wishes,reduced,romance,audio,onOpen:()=>{pause();requestFrame();}});
birthdayDecor=makeBirthdayDecor({reduced,wishes:birthday.wishes,romance,requestFrame,onInteract:pause});
body.classList.add('js');
for(const id of['index-open','sound','play','open-book','clear-glass','envelope','candle','replay','final-index','hanging-heart','folded-wish'])$('#'+id).hidden=false;

paper.hidden=true;
$('#finale').style.setProperty('--garden','0');
setMotion();
requestFrame();
