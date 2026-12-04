const colors = ['#c8a46c', '#792b42', '#d6b78a', '#fff0c1', '#c48d98', '#98734b'];
export const celebrationDuration = 5.2;

export function makeBirthdayPoppers(compact) {
  const count = compact ? 28 : 42;
  return [-1, 1].flatMap((side) => Array.from({ length: count }, (_, index) => {
    const random = Math.random;
    const kind = index % 6 === 0 ? 'heart' : index % 7 === 0 ? 'star' : 'paper';
    return {
      side, kind,
      color: colors[(index + (side > 0 ? 2 : 0)) % colors.length],
      delay: (side > 0 ? .22 : 0) + random() * (kind === 'heart' ? 1.55 : .34),
      start: .69 + random() * .06,
      vx: .045 + random() * (kind === 'heart' ? .23 : .48),
      vy: .2 + random() * .43,
      turn: (random() - .5) * 8,
      size: kind === 'heart' ? 9 + random() * 11 : 3 + random() * 6,
      phase: random() * Math.PI * 2,
    };
  }));
}

function heart(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, size * .43);
  ctx.bezierCurveTo(-size * 1.12, -size * .28, -size * .37, -size * .75, 0, -size * .32);
  ctx.bezierCurveTo(size * .37, -size * .75, size * 1.12, -size * .28, 0, size * .43);
  ctx.fill();
}

function star(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size * .19, -size * .19);
  ctx.lineTo(size * .65, 0);
  ctx.lineTo(size * .19, size * .19);
  ctx.lineTo(0, size);
  ctx.lineTo(-size * .19, size * .19);
  ctx.lineTo(-size * .65, 0);
  ctx.lineTo(-size * .19, -size * .19);
  ctx.closePath();
  ctx.fill();
}

export function paintBirthdayPoppers(ctx, particles, time, width, height, compact) {
  const edge = compact ? .13 : .16;
  const scale = compact ? .76 : 1;


  for (const piece of particles) {
    const t = time - piece.delay;
    if (t <= 0) continue;
    const floats = piece.kind === 'heart';
    const life = floats ? 3.62 : 2.65;
    if (t > life) continue;
    const drag = 1 - Math.exp(-t * (floats ? 1.55 : 1.9));
    const drift = Math.sin(t * 3 + piece.phase);
    const startX = piece.side < 0 ? edge : 1 - edge;
    const x = width * (startX - piece.side * piece.vx * drag + drift * .021 * t);
    const y = height * (piece.start - piece.vy * drag + (floats ? -.044 * t : .084 * t * t));
    const size = piece.size * scale;

    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(floats ? drift * .34 : piece.turn * t);
    ctx.globalAlpha = Math.min(1, t * 16, (life - t) * (floats ? 1.2 : 2));
    ctx.fillStyle = piece.color;
    if (floats) heart(ctx,size);
    else if (piece.kind === 'star') star(ctx,size);
    else {
      ctx.scale(.4 + .6 * Math.abs(Math.cos(piece.phase + t * 7)),1);
      ctx.fillRect(-size / 2,-size / 4,size,size / 2);
    }
    ctx.restore();
  }
}
