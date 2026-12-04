// "A Garden of Wishes": each wish lives in an illustrated object. One shared letter reveals it.
// No server or network: every asset is local, and the markup works (as a plain list) without JS.

export function makeWishGarden({root, wishes, reduced, romance, audio, onOpen}) {
  const scene = root.querySelector('.garden-scene');
  const objects = [...scene.querySelectorAll('.wish-object')];
  const letter = scene.querySelector('#wish-letter');
  const letterTitle = letter.querySelector('#wish-letter-title');
  const letterText = letter.querySelector('#wish-letter-text');
  const closeButton = letter.querySelector('.wish-letter-close');
  const thread = scene.querySelector('.garden-thread');
  const threadPath = thread.querySelector('.thread-line');
  const threadFound = thread.querySelector('.thread-found');
  const portrait = scene.querySelector('.garden-portrait');
  const heart = root.querySelector('#wish-heart');
  const rose = root.querySelector('#pressed-rose');
  const count = root.querySelector('#garden-count');
  const found = new Set();
  let current = null;
  let inView = false;
  let scrollFrame = 0;

  root.classList.add('garden-live');
  objects.forEach((object, i) => {
    object.dataset.message = wishes[i] || 'Wishing you a beautiful birthday.';
    object.addEventListener('click', () => (current === object ? close() : open(object)));
    // A light touch makes hanging things swing, like real string.
    object.addEventListener('pointerenter', () => nudge(object));
  });
  closeButton.addEventListener('click', () => close());
  root.addEventListener('keydown', (event) => { if (event.key === 'Escape' && current) close(); });
  scene.addEventListener('click', (event) => {
    if (current && !event.target.closest('.wish-object, #wish-letter')) close(false);
  });

  function nudge(object) {
    if (reduced.matches || object.classList.contains('nudge')) return;
    object.classList.add('nudge');
    object.addEventListener('animationend', () => object.classList.remove('nudge'), {once: true});
  }

  function centerOf(object) {
    const box = object.querySelector('.wo-art').getBoundingClientRect();
    const frame = scene.getBoundingClientRect();
    return {x: box.left + box.width / 2 - frame.left, y: box.top + box.height / 2 - frame.top, box};
  }

  function open(object) {
    onOpen?.();
    if (current) current.classList.remove('is-open');
    current = object;
    found.add(object.dataset.id);
    object.classList.add('is-open', 'is-found');
    objects.forEach((other) => other.setAttribute('aria-expanded', String(other === object)));
    scene.classList.add('has-open');

    // Push neighbours gently away from the chosen wish.
    const origin = centerOf(object);
    objects.forEach((other) => {
      if (other === object) { other.style.setProperty('--push-x', '0px'); other.style.setProperty('--push-y', '0px'); return; }
      const c = centerOf(other);
      const dx = c.x - origin.x, dy = c.y - origin.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const strength = Math.max(0, 1 - distance / 420) * 22;
      other.style.setProperty('--push-x', (dx / distance * strength).toFixed(1) + 'px');
      other.style.setProperty('--push-y', (dy / distance * strength).toFixed(1) + 'px');
    });

    // Write the message word by word, as if ink is spreading into paper.
    letterTitle.textContent = object.dataset.title;
    letterText.replaceChildren(...object.dataset.message.split(' ').flatMap((word, i) => {
      const span = document.createElement('span');
      span.className = 'ink-word';
      span.style.setProperty('--i', i);
      span.textContent = word;
      return [span, document.createTextNode(' ')];
    }));
    placeLetter(origin);
    letter.hidden = false;
    letter.classList.remove('is-writing');
    void letter.offsetWidth;
    letter.classList.add('is-writing');

    if (object.dataset.backdrop) {
      portrait.classList.remove('is-shown');
      portrait.onload = () => portrait.classList.add('is-shown');
      portrait.src = object.dataset.backdrop;
      if (portrait.complete) portrait.classList.add('is-shown');
    }

    audio?.cue(4);
    const {box} = origin;
    romance?.burst(box.left + box.width / 2, box.top + box.height / 3, 6);
    romance?.scatter?.(box.left + box.width / 2, box.top + box.height / 2, reduced.matches ? 0 : 8);
    updateProgress();
    letter.scrollIntoView({block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth'});
    letterTitle.focus({preventScroll: true});
  }

  function placeLetter(origin) {
    const frame = scene.getBoundingClientRect();
    const compact = frame.width < 700;
    const width = Math.min(frame.width * (compact ? .9 : .4), 400);
    letter.style.width = width + 'px';
    const height = letter.offsetHeight || 260;
    // Sit beside the object on wide screens, below or above it on portrait screens.
    let left, top;
    if (compact) {
      left = (frame.width - width) / 2;
      top = origin.y < frame.height * .6 ? origin.y + origin.box.height * .6 : origin.y - origin.box.height * .6 - height;
    } else {
      left = origin.x < frame.width / 2 ? origin.x + origin.box.width * .7 : origin.x - origin.box.width * .7 - width;
      top = origin.y - height / 2;
    }
    letter.style.left = Math.max(8, Math.min(frame.width - width - 8, left)) + 'px';
    letter.style.top = Math.max(8, Math.min(frame.height - height - 8, top)) + 'px';
  }

  function close(returnFocus = true, instant = false) {
    if (!current) return;
    const object = current;
    current = null;
    object.classList.remove('is-open');
    objects.forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      other.style.removeProperty('--push-x');
      other.style.removeProperty('--push-y');
    });
    scene.classList.remove('has-open');
    portrait.classList.remove('is-shown');
    letter.classList.add('is-folding');
    const finish = () => { letter.hidden = true; letter.classList.remove('is-folding', 'is-writing'); };
    if (reduced.matches || instant) finish(); else setTimeout(finish, 420);
    if (returnFocus) object.focus({preventScroll: true});
  }

  function updateProgress() {
    const share = found.size / objects.length;
    heart?.style.setProperty('--heart-progress', share);
    root.style.setProperty('--found', share);
    threadFound.style.strokeDashoffset = String(1 - share);
    count.textContent = found.size === objects.length
      ? 'Every wish found. Every one of them is yours.'
      : `${found.size} of ${objects.length} wishes found`;
    if (rose) rose.hidden = found.size !== objects.length;
    root.classList.toggle('garden-complete', found.size === objects.length);
  }

  // One crimson thread ties every wish together, passing through each object's heart.
  function layoutThread() {
    const frame = scene.getBoundingClientRect();
    if (!frame.width) return;
    thread.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
    const points = objects.map((object) => {
      const art = object.querySelector('.wo-art').getBoundingClientRect();
      return [art.left + art.width / 2 - frame.left, art.top + art.height * .55 - frame.top];
    });
    const anchor = root.querySelector('.garden-heart')?.getBoundingClientRect();
    if (anchor) points.push([anchor.left + anchor.width / 2 - frame.left, anchor.top + anchor.height * .35 - frame.top]);
    let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i];
      const sag = Math.min(60, Math.abs(x1 - x0) * .25 + 18);
      d += ` C${(x0 + (x1 - x0) * .35).toFixed(1)} ${(y0 + sag).toFixed(1)} ${(x0 + (x1 - x0) * .65).toFixed(1)} ${(y1 + sag).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    threadPath.setAttribute('d', d);
    threadFound.setAttribute('d', d);
  }

  // Depth-based parallax: background art, thread and objects drift at different rates.
  function parallax() {
    scrollFrame = 0;
    if (reduced.matches || !inView) return;
    const box = root.getBoundingClientRect();
    const progress = (innerHeight - box.top) / (innerHeight + box.height) - .5;
    root.style.setProperty('--garden-scroll', progress.toFixed(3));
  }
  addEventListener('scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(parallax); }, {passive: true});
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    root.classList.toggle('garden-in-view', inView);
    if (inView) { layoutThread(); parallax(); }
  }, {rootMargin: '20% 0px'}).observe(root);
  new ResizeObserver(() => {
    layoutThread();
    if (current) placeLetter(centerOf(current));
  }).observe(scene);

  updateProgress();

  return {
    reset() {
      close(false, true);
      found.clear();
      objects.forEach((object) => object.classList.remove('is-found'));
      updateProgress();
    },
  };
}
