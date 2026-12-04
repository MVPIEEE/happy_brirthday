import {birthdayIllustrations} from './birthday-art.js';

export function makeBirthdayDecor({reduced, wishes, romance, requestFrame, onInteract}) {
  const decorations=[];
  const status=document.createElement('p');
  status.className='visually-hidden';
  status.id='birthday-decoration-status';
  status.setAttribute('role','status');
  document.body.append(status);

  const surprise=document.createElement('dialog');
  surprise.id='birthday-surprise';
  surprise.setAttribute('aria-labelledby','birthday-surprise-title');
  surprise.innerHTML='<div class="birthday-surprise-art" aria-hidden="true"></div><p class="small-caps">A birthday wish, tucked away</p><h2 id="birthday-surprise-title"></h2><p id="birthday-surprise-message"></p><button type="button" class="text-button">Tuck it back</button>';
  document.body.append(surprise);
  surprise.querySelector('button').addEventListener('click',()=>surprise.close());
  surprise.addEventListener('click',(event)=>{
    const bounds=surprise.getBoundingClientRect();
    if(event.target===surprise&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom))surprise.close();
  });

  const observer=new IntersectionObserver((entries)=>{
    for(const entry of entries)entry.target.classList.toggle('in-view',entry.isIntersecting);
  },{rootMargin:'30px'});

  function celebrate(node) {
    const bounds=node.getBoundingClientRect();
    const x=bounds.left+bounds.width/2;
    const y=bounds.top+bounds.height/2;
    romance.burst(x,y,4);
    romance.scatter(x,y,12);
    requestFrame();
  }

  function reveal(node,title,illustration,wishIndex) {
    node.classList.add('is-open');
    surprise.querySelector('.birthday-surprise-art').innerHTML=birthdayIllustrations[illustration];
    surprise.querySelector('h2').textContent=title;
    surprise.querySelector('#birthday-surprise-message').textContent=wishes[wishIndex];
    surprise.showModal();
    celebrate(node);
  }

  function add(selector,illustration,className,label,action) {
    const parent=document.querySelector(selector);
    if(!parent)return;
    const node=document.createElement(action?'button':'span');
    node.className='birthday-decoration '+className;
    node.innerHTML=birthdayIllustrations[illustration];
    if(action) {
      node.type='button';
      node.setAttribute('aria-label',label);
      node.title=label;
      node.addEventListener('click',(event)=>{event.stopPropagation();onInteract();action(node);});
    } else node.setAttribute('aria-hidden','true');
    parent.append(node);
    observer.observe(node);
    decorations.push(node);
    return node;
  }

  add('#prologue','bunting','birthday-bunting');
  add('#book','cake','birthday-cake','A birthday cake with a little wish',(node)=>{
    reveal(node,'A slice of birthday joy.','cake',0);
  });
  const balloon=add('.ink-stage','balloon','birthday-balloon','Tap the balloon to release birthday hearts',(node)=>{
    const popped=node.classList.toggle('is-popped');
    node.setAttribute('aria-pressed',String(popped));
    status.textContent=popped?'A little balloonful of birthday love, just for you.':'Another little birthday surprise.';
    celebrate(node);
  });
  balloon.setAttribute('aria-pressed','false');
  add('#memory-P04','gift','birthday-gift','Unwrap a birthday wish',(node)=>{
    reveal(node,'A little gift, with love.','gift',1);
  });
  add('#memory-P05 .spread-copy','hat','birthday-party-hat');
  add('#memory-P04 .original','sparkles','birthday-pencil-sparkles');
  add('#window-frame','rose','birthday-rose-sprig');
  add('.rain-copy','wish-card','birthday-wish-charm','Open the little hanging birthday wish',(node)=>{
    reveal(node,'A gentler little wish.','wish-card',4);
  });
  add('#wishes','bunting','birthday-wish-bunting');
  add('.letter-heading','cupcake','birthday-cupcake','A cupcake with an extra birthday wish',(node)=>{
    reveal(node,'A little birthday sweetness.','cupcake',8);
  });
  add('.final-portrait','sparkles','birthday-final-sparkles');

  let pulled=false;
  let skipClick=false;
  let startY=null;
  const ribbon=add('.wishes-heading','ribbon','birthday-pull-ribbon','Pull or tap the birthday ribbon for a celebration',(node)=>{
    if(skipClick){skipClick=false;return;}
    pull(node);
  });
  ribbon.insertAdjacentHTML('beforeend','<span class="birthday-ribbon-label">Pull</span>');
  function pull(node) {
    pulled=true;
    node.classList.remove('ribbon-released');
    // Restart the spring only in response to a deliberate pull or tap.
    void node.offsetWidth;
    node.classList.add('ribbon-released');
    status.textContent='A birthday celebration, sent with love.';
    celebrate(node);
  }
  ribbon.addEventListener('pointerdown',(event)=>{
    if(event.button!==0)return;
    onInteract();
    startY=event.clientY;
    pulled=false;
    ribbon.setPointerCapture(event.pointerId);
  });
  ribbon.addEventListener('pointermove',(event)=>{
    if(startY===null)return;
    const distance=Math.max(0,Math.min(48,event.clientY-startY));
    ribbon.style.setProperty('--ribbon-pull',distance+'px');
    if(distance>30&&!pulled){pull(ribbon);skipClick=true;}
  });
  function release() {
    startY=null;
    ribbon.style.setProperty('--ribbon-pull','0px');
  }
  ribbon.addEventListener('pointerup',release);
  ribbon.addEventListener('pointercancel',()=>{
    release();
    skipClick=false;
  });

  return {
    update() {
      for(const node of decorations){
        if(!node.classList.contains('in-view'))continue;
        const top=node.parentElement.getBoundingClientRect().top;
        node.style.setProperty('--decor-shift',reduced.matches?'0px':Math.max(-3,Math.min(3,top*.006))+'px');
      }
    },
    reset() {
      surprise.close();
      decorations.forEach((node)=>node.classList.remove('is-open','is-popped','ribbon-released'));
      balloon.setAttribute('aria-pressed','false');
      release();
      skipClick=false;
      status.textContent='';
    },
  };
}
