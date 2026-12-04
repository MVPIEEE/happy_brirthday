// Small page-wide touches: handwritten notes write themselves in, and the story
// controls step aside while reading so they never sit on top of the content.
export function makePageChrome({reduced, isPlaying = () => false}) {
  const notes = document.querySelectorAll('.bday-note');
  if (reduced.matches || !('IntersectionObserver' in window)) {
    notes.forEach((note) => note.classList.add('is-written'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-written');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -12% 0px'});
    notes.forEach((note) => observer.observe(note));
  }

  const controls = document.querySelector('.story-controls');
  let lastY = scrollY;
  let idle = 0;
  let frame = 0;
  function update() {
    frame = 0;
    const y = scrollY;
    const delta = y - lastY;
    if (Math.abs(delta) < 6) return;
    // Tuck away while reading downwards; come back on any upward scroll or a pause.
    controls.classList.toggle('is-tucked', !isPlaying() && delta > 0 && y > innerHeight * .5);
    lastY = y;
    clearTimeout(idle);
    idle = setTimeout(() => controls.classList.remove('is-tucked'), 1400);
  }
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, {passive: true});
  controls.addEventListener('focusin', () => controls.classList.remove('is-tucked'));
}
