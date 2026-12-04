const heartPath = 'M25 43C-8 19 13-1 25 13C37-1 58 19 25 43Z';

export function makeRomance(reduced, compact) {
  const layer=document.createElement('div');
  layer.id='romance-layer';
  layer.setAttribute('aria-hidden','true');
  document.body.append(layer);
  let hearts=[];
  let lastAmbient=0;
  let lastActive=0;

  const shapes = {
    heart: heartPath,
    petal: 'M9 36C-5 8 35-4 41 14C48 33 22 46 9 36ZM10 35Q22 25 35 13',
    star: 'M25 4Q26 22 43 25Q26 27 25 45Q22 28 7 25Q22 22 25 4Z',
    confetti: 'M14 9L30 12L34 40L18 37Z',
  };

  function spawn(x,y,count,kind) {
    if(reduced.matches)return;
    const available=Math.min(count,26-hearts.length);
    for(let i=0;i<available;i++){
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 50 50');
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d',shapes[kind]);
      svg.dataset.kind=kind;
      svg.style.width=svg.style.height='0';
      svg.append(path);
      layer.append(svg);
      hearts.push({
        node:svg,x,y,born:performance.now(),duration:1800+Math.random()*900,
        dx:(Math.random()-.5)*110,dy:-70-Math.random()*80,
        rotate:(Math.random()-.5)*40,size:12+Math.random()*12,
      });
    }
  }

  function burst(x,y,count=5) {
    spawn(x,y,count,'heart');
  }

  function scatter(x,y,count=12) {
    for(let i=0;i<count;i++)spawn(x,y,1,i%3===0?'star':i%3===1?'petal':'confetti');
  }

  function tick(now,chapter) {
    if(reduced.matches){clear();return false;}
    if((chapter===0||chapter===4)&&now-lastAmbient>5400&&now-lastActive<15000){
      lastAmbient=now;
      burst(innerWidth*(.2+Math.random()*.6),innerHeight*.8,1);
    }
    hearts=hearts.filter((heart)=>{
      const t=(now-heart.born)/heart.duration;
      if(t>=1){heart.node.remove();return false;}
      heart.node.style.width=heart.size+'px';
      heart.node.style.height=heart.size+'px';
      const x=heart.x+heart.dx*t+Math.sin(t*4)*8;
      const y=heart.y+heart.dy*t;
      heart.node.style.transform='translate('+x+'px,'+y+'px) rotate('+(heart.rotate*t)+'deg)';
      heart.node.style.opacity=String(Math.min(1,t*8,(1-t)*2)*.8);
      return true;
    });
    return hearts.length>0;
  }

  function clear() {
    hearts.forEach((heart)=>heart.node.remove());
    hearts=[];
  }

  function touch(event) {
    lastActive=performance.now();
    if(event.pointerType==='mouse'&&event.button!==0)return;
    if(event.target.closest('#sound,#play,#memory-index,.reading-controls,.portrait-modes'))return;
    burst(event.clientX,event.clientY,compact.matches?3:5);
  }

  return {burst,scatter,tick,touch,clear};
}
