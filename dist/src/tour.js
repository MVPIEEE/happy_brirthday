// Guided motion ends before wishes and reading. Manual input cancels immediately.
export function makeTour() {
  let route = null;
  return {
    start(now, y, chapters) {
      const target = chapters.find((chapter) => chapter.id === 'wishes').offsetTop;
      route = y < target - 1 ? { last: now, readyAt: now, target } : null;
    },
    step(now, y) {
      if (!route || now < route.readyAt) return undefined;
      const elapsed = Math.min(50, Math.max(0, now - route.last));
      route.last = now;
      const ink = document.querySelector('#ink');
      const inInk = y >= ink.offsetTop && y < ink.offsetTop + ink.offsetHeight;
      const speed = inInk ? 90 : 170;
      const next = Math.min(route.target, y + speed * elapsed / 1000);
      if (next >= route.target) route = null;
      return next;
    },
    stop() { route = null; },
    get playing() { return Boolean(route); },
  };
}
