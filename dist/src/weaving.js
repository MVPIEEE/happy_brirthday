// Source pixels supply thread colours. The output is built from warp/weft strokes.
export function makeWeaving(canvas, source, onReady) {
  const context=canvas.getContext('2d');
  if(!context)return {draw(){return false;}};
  const columns=144;
  const rows=216;
  const width=576;
  const image=new Image();
  let height=864;
  let colors=null;
  let threads=[];
  let lastProgress=-1;

  function colorAt(column,row) {
    const offset=(row*columns+column)*4;
    return 'rgb('+colors[offset]+','+colors[offset+1]+','+colors[offset+2]+')';
  }

  image.onload=()=>{
    height=Math.round(width*image.naturalHeight/image.naturalWidth);
    const sampler=document.createElement('canvas');
    sampler.width=columns;
    sampler.height=rows;
    const sample=sampler.getContext('2d',{willReadFrequently:true});
    sample.drawImage(image,0,0,columns,rows);
    colors=sample.getImageData(0,0,columns,rows).data;
    canvas.width=width;
    canvas.height=height;
    canvas.dataset.totalRows=String(rows);
    const dx=width/columns;
    const dy=height/rows;

    // Cache the individual spun threads, never a complete photographic bitmap.
    threads=Array.from({length:rows},(_,row)=>{
      const strip=document.createElement('canvas');
      strip.width=width;
      strip.height=Math.ceil(dy)+2;
      const thread=strip.getContext('2d');
      thread.lineCap='round';
      for(let column=0;column<columns;column++){
        const x=column*dx;
        const y=dy/2+1;
        thread.strokeStyle=colorAt(column,row);
        thread.lineWidth=dy*.96;
        thread.beginPath();
        thread.moveTo(x,y+Math.sin(column*.8)*.12);
        thread.lineTo(x+dx+.25,y+Math.sin((column+1)*.8)*.12);
        thread.stroke();
        if((row+column)%2===0){
          thread.lineWidth=dx*.50;
          thread.beginPath();
          thread.moveTo(x+dx*.5,1);
          thread.quadraticCurveTo(x+dx*.65,y,x+dx*.5,dy+1);
          thread.stroke();
          thread.strokeStyle='#fff4e22a';
          thread.lineWidth=.4;
          thread.beginPath();
          thread.moveTo(x+dx*.3,1.3);
          thread.lineTo(x+dx*.3,dy*.7);
          thread.stroke();
        }
      }
      return strip;
    });
    canvas.classList.add('weave-ready');
    onReady();
  };
  image.src=source;

  function draw(progress) {
    if(!colors)return false;
    const p=Math.max(0,Math.min(1,progress));
    if(Math.abs(p-lastProgress)<.001)return false;
    lastProgress=p;
    const dx=width/columns;
    const dy=height/rows;
    context.clearRect(0,0,width,height);
    canvas.dataset.weaveProgress=p.toFixed(3);
    context.lineCap='round';

    // Long, neutral warp strands are stretched before the coloured weft arrives.
    context.strokeStyle='#9c795738';
    context.lineWidth=.65;
    for(let column=0;column<=columns;column++){
      const warp=Math.max(0,Math.min(1,(p-column/columns*.10)*6));
      context.beginPath();
      context.moveTo(column*dx,0);
      context.lineTo(column*dx,height*warp);
      context.stroke();
    }
    let finished=0;
    for(let row=0;row<rows;row++){
      const start=.08+row/rows*.71;
      const construction=Math.max(0,Math.min(1,(p-start)/.17));
      if(!construction)continue;
      const length=Math.max(1,Math.round(width*construction));
      const x=row%2?width-length:0;
      const y=row*dy;
      context.drawImage(threads[row],x,0,length,threads[row].height,x,y-1,length,threads[row].height);
      if(construction===1)finished++;
      else {
        const needleX=row%2?width*(1-construction):width*construction;
        context.strokeStyle='#792b4260';
        context.lineWidth=.65;
        context.beginPath();
        context.moveTo(needleX,y+dy*.5);
        context.quadraticCurveTo(needleX+14,y-5,needleX+22,y+6);
        context.stroke();
      }
    }
    canvas.dataset.completedRows=String(finished);

    // Curved contour stitches follow contrast edges sampled from the actual portrait.
    context.lineWidth=.5;
    for(let row=12;row<rows-12;row+=5){
      if(p<.22+row/rows*.7)continue;
      for(let column=12;column<columns-12;column+=4){
        const offset=(row*columns+column)*4;
        const next=offset+12;
        const contrast=Math.abs(colors[offset]-colors[next])+Math.abs(colors[offset+1]-colors[next+1]);
        if(contrast<75)continue;
        const x=column*dx,y=row*dy;
        context.strokeStyle='#39261938';
        context.beginPath();
        context.moveTo(x,y);
        context.quadraticCurveTo(x+dx,y-dy*.5,x+dx*1.8,y+dy*.35);
        context.stroke();
      }
    }
    return true;
  }
  return {draw};
}
