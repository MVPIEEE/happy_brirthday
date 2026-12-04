// HTMLAudio works with the locally supplied track, including direct file opening.
export function makeAudio(settings) {
  const music = new Audio(new URL(settings.path,document.baseURI).href);
  music.id = 'birthday-music';
  music.preload = 'none';
  music.loop = settings.loop !== false;
  music.volume = 0;
  document.body.append(music);
  let enabled = false;
  let scene = 0;
  let fade = null;
  let revision = 0;
  let suspended = false;

  function fadeTo(volume, pauseAfter = false) {
    const token = ++revision;
    const start = music.volume;
    const at = performance.now();
    clearInterval(fade);
    fade = setInterval(() => {
      if (token !== revision) return;
      const t = Math.min(1,(performance.now()-at)/850);
      music.volume = start+(volume-start)*t*t*(3-2*t);
      if (t === 1) {
        clearInterval(fade);
        fade = null;
        if (pauseAfter) music.pause();
      }
    },35);
  }

  return {
    async setEnabled(value, chapter) {
      scene = chapter;
      if (value) {
        await music.play();
        enabled = true;
        suspended = false;
        fadeTo(settings.volume*(scene===5?.16:1));
      } else {
        enabled = false;
        fadeTo(0,true);
      }
      return enabled;
    },
    cue(chapter) {
      scene = chapter;
      if (enabled && !suspended) fadeTo(settings.volume*(chapter===5?.16:1));
    },
    visibility(hidden) {
      if (!enabled) return;
      if (hidden) {
        clearInterval(fade);
        revision++;
        music.volume=0;
        music.pause();
        suspended=true;
      }
      // Resume remains a deliberate sound-control action after a tab change.
    },
  };
}
