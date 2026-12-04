function seeded(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
}
export function plateFragments(compact){
 const random=seeded(417);
 const columns=compact?5:7;
 const rows=compact?6:8;
 const grid=Array.from({length:rows+1},(_,y)=>Array.from({length:columns+1},(_,x)=>[
   x===0?0:x===columns?1:(x+(random()-.5)*.65)/columns,
   y===0?0:y===rows?1:(y+(random()-.5)*.65)/rows,
 ]));
 const pieces=[];
 function triangle(points){
  const x=points.reduce((sum,p)=>sum+p[0]/3,0);
  const y=points.reduce((sum,p)=>sum+p[1]/3,0);
  pieces.push({points,x,y,spin:(random()-.5)*4.5,force:.5+random()*.8,delay:random()*.13});
 }
 for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
  triangle([grid[y][x],grid[y][x+1],grid[y+1][x]]);
  triangle([grid[y][x+1],grid[y+1][x+1],grid[y+1][x]]);
 }
 return pieces;
}
export function drawPlate(canvas,pieces,elapsed,impact,reduced){
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const bounds=canvas.getBoundingClientRect();
 const w=bounds.width,h=bounds.height;
 const d=Math.min(devicePixelRatio||1,1.5);
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
 }
 ctx.setTransform(d,0,0,d,0,0);
 ctx.clearRect(0,0,w,h);
 if(reduced||elapsed>2.6)return;
 if(elapsed<0){
  const glass=ctx.createLinearGradient(0,0,w,h);
  glass.addColorStop(0,'#ffe6b45c');glass.addColorStop(.35,'#ffffff0a');glass.addColorStop(.65,'#fff1d029');glass.addColorStop(1,'#c8a46c40');
  ctx.fillStyle=glass;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#fff2ca80';ctx.lineWidth=2;ctx.strokeRect(1,1,w-2,h-2);
  return;
 }
 if(elapsed<.42){
  ctx.beginPath();
  ctx.ellipse(impact[0]*w,impact[1]*h,Math.max(1,elapsed*w),Math.max(1,elapsed*h),0,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,235,197,'+Math.max(0,.42-elapsed)+')';
  ctx.lineWidth=.8;
  ctx.stroke();
 }
 for(const piece of pieces){
  const distance=Math.hypot(piece.x-impact[0],piece.y-impact[1]);
  const crackReached=elapsed > distance*.23;
  if(!crackReached)continue;
  const t=Math.max(0,elapsed-.27-piece.delay);
  const travel=1-Math.exp(-t*1.3);
  const x=piece.x*w+(piece.x-impact[0])*w*travel*piece.force;
  const y=piece.y*h+(piece.y-impact[1])*h*travel*piece.force+t*t*h*.04;
  ctx.save();ctx.translate(x,y);ctx.rotate(piece.spin*travel);
  ctx.globalAlpha=Math.max(0,1-t/2.3);
  ctx.beginPath();
  piece.points.forEach(([px,py],i)=>{
   if(!i)ctx.moveTo((px-piece.x)*w,(py-piece.y)*h);
   else ctx.lineTo((px-piece.x)*w,(py-piece.y)*h);
  });
  ctx.closePath();
  ctx.fillStyle=t<.15?'#fff1d020':'#c8a46c19';
  ctx.strokeStyle='#f9d8a7b3';ctx.lineWidth=.7;
  ctx.fill();ctx.stroke();ctx.restore();
  if(t>1.25){
   ctx.beginPath();
   ctx.arc(x,y,Math.max(.4,2.3-(t-1.25)),0,Math.PI*2);
   ctx.fillStyle='rgba(121,43,66,'+Math.max(0,.6-(t-1.25)*.5)+')';
   ctx.fill();
  }
 }
}
