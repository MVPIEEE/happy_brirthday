# Motion design for celebration moments: confetti, candles, balloons, hearts, handwriting reveals and a staged finale

Scope: refining the animations of a vanilla JS/CSS/SVG/Canvas 2D birthday microsite. The finale is an SVG cake with 3 candles blown out by tap (with smoke), then canvas poppers, balloons, hearts, a ribbon stroke-draw, blooming flowers, gold confetti, a portrait going from greyscale to colour and a clip-path "Happy Birthday" reveal, all over about 3.5 s. Elsewhere: swinging ornaments on strings, blooming buds, unfolding envelopes, word-by-word ink-spread text.

Research budget note: about 20 tool calls. The official Material 3 and Apple HIG motion pages are client-rendered, so the fetch tool returned only their titles. Material 3 token values below come from secondary sources and are flagged.

---

## 1. Motion fundamentals for UI: durations, easing, stagger, anticipation/follow-through, choreography, avoiding overload

### Takeaway
For ordinary UI feedback, use 100–400 ms with ease-out (decelerate) for things that enter and ease-in (accelerate) for things that leave. Keep "expressive" (slower, more vibrant) motion for rare, important moments. A birthday finale qualifies, but it should be built from short, overlapping beats with one focal point at a time, not one long simultaneous blast. Motion that repeats or is seen often should be shorter and subtler. Honour `prefers-reduced-motion` by removing non-essential decorative motion.

### Cited Findings
**Durations (NN/g, Page Laubheimer, 9 Feb 2020)**
- The general range is 100–500 ms. Aim for the shortest duration that doesn't feel jarring. Animations are "far more common" to be too long than too short. — [NN/g: Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/)
- Simple feedback (checkbox, toggle) is about 100 ms. Substantial screen changes (modal open) are 200–300 ms. The typical range is 100–400 ms, with 400 ms reserved for large movements across big screens. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Entering elements should take slightly longer than exiting ones, e.g. a popup appears in 300 ms and disappears in 200–250 ms. Changes as small as 250 ms to 300 ms are perceptible. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- "At 500 ms, animations start to feel like a drag." Too-fast motion is hard to see or dizzying. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Frequency and fatigue: the more often users see an animation, the shorter and subtler it should be. A long, exaggerated motion becomes annoying with repetition. — [NN/g](https://www.nngroup.com/articles/animation-duration/)
- Easing: linear looks unnatural. Ease-out is the default (responsive, lets the eye settle). Use ease-in for elements leaving the screen. Ease-in-out is fastest in the middle. — [NN/g](https://www.nngroup.com/articles/animation-duration/)

**IBM Carbon motion (productive vs expressive)**
- Carbon defines two styles. Productive motion is subtle and efficient. Expressive motion is "more vibrant and highly visible" and is reserved for "occasional, important moments": opening a new page, activating a primary action, system alerts, or when the movement itself conveys meaning. — [Carbon Design System: Motion overview](https://carbondesignsystem.com/elements/motion/overview/)
- Duration tokens: fast-01 70 ms (button/toggle feedback), fast-02 110 ms (subtle fades), moderate-01 150 ms (small expansions, short moves), moderate-02 240 ms (larger expansions, toasts), slow-01 400 ms (large expansions, important alerts), slow-02 700 ms (background dimming). — [Carbon motion overview](https://carbondesignsystem.com/elements/motion/overview/); also in [@carbon/motion SCSS](https://cdn.jsdelivr.net/npm/@carbon/motion@11.45.0/index.scss)
- Easing curves. Standard productive `cubic-bezier(0.2,0,0.38,0.9)`, standard expressive `cubic-bezier(0.4,0.14,0.3,1)`. Entrance productive `(0,0,0.38,0.9)`, entrance expressive `(0,0,0.3,1)`. Exit productive `(0.2,0,1,0.9)`, exit expressive `(0.4,0.14,1,1)`. Use standard when the element stays visible throughout, and exit when it leaves for good. — [Carbon motion overview](https://carbondesignsystem.com/elements/motion/overview/)

**Material Design 3 (secondary sources, not verified against m3.material.io, which did not render for the fetcher)**
- Emphasized is `cubic-bezier(0.2,0,0,1)`, emphasized-accelerate `(0.3,0,0.8,0.15)`, standard-decelerate `(0,0,0,1)`. — [bevy_material_ui motion.rs (third-party port)](https://docs.rs/crate/bevy_material_ui/latest/source/src/motion.rs)
- Emphasized-decelerate (entering) is `cubic-bezier(0.05,0.7,0.1,1)` and emphasized-accelerate (exiting) is `(0.3,0,0.8,0.15)`. Use emphasized for on-screen moves, emphasized-decelerate for entering, emphasized-accelerate for exiting. — [Motion Design Tokens guide](https://camoa.github.io/dev-guides/css/css-craft/motion-design-tokens); [Flutter UI kit AppMotion](https://pub.dev/documentation/flutter_ui_kit_theme/0.1.16/tokens_app_motion/AppMotion-class.html)
- M3 duration tokens run from Short1 = 50 ms to ExtraLong4 = 1000 ms. — [Android Compose motion easing tokens rule (secondary)](https://skill-wiki.github.io/atom/android-compose/rule-motion-easing-tokens). The full per-token table was not retrieved.
- Material 1 (legacy) duration/easing guidance is still online. — [m1.material.io duration-easing](https://m1.material.io/motion/duration-easing.html)

**Reduced motion (web.dev, Thomas Steiner)**
- `reduce` means removing movement "preferably to the point where all non-essential movement is removed". Decorative effects are the first to remove: animated gradients, parallax, background video, reveal animations, autoplay. Keep motion that gives feedback or conveys meaning. — [web.dev: prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion)
- Parallax and zooming effects are named vestibular triggers (dizziness, nausea, migraine). — [web.dev](https://web.dev/articles/prefers-reduced-motion)
- In JS, use `matchMedia('(prefers-reduced-motion: reduce)')` and listen for `change`, because CSS updates automatically but JS animations don't. Stop in-flight JS animations in the handler. — [web.dev](https://web.dev/articles/prefers-reduced-motion)
- A browser-extension approach that forces reduced motion by shortening CSS durations can't stop Web Animations API motion and may break code that relies on `animationend`. — [web.dev](https://web.dev/articles/prefers-reduced-motion)
- NN/g also cites seizure risk from flashing or hard colour cuts. — [NN/g](https://www.nngroup.com/articles/animation-duration/)

**Apple HIG**
- The HIG Motion page couldn't be fetched (JS-rendered). No quotable findings. See Gaps.

### Inferences
- **Finale choreography (about 3.5 s), proposed.** Treat it as one expressive moment made of overlapping beats with a single focal point per beat. Offset each beat by 150–300 ms and let neighbours overlap by about 50%. One possible timeline after the third candle goes out:
  - 0 ms: last smoke wisp (anticipation: a 300–400 ms pause of near-stillness and a slight dim, so the release reads clearly).
  - 350 ms: poppers fire from the bottom corners (canvas, about 120 ms burst).
  - 450–900 ms: "Happy Birthday" clip-path reveal (600–800 ms, expressive entrance easing `cubic-bezier(0,0,0.3,1)` or M3 emphasized-decelerate). This is the focal point.
  - 700 ms onward: gold confetti falls (physics-driven, no fixed duration).
  - 900–1600 ms: portrait greyscale to colour (about 800–1200 ms, ease-in-out, because it is an in-place change).
  - 1100 ms onward: flowers bloom with a 60–90 ms per-flower stagger.
  - 1200 ms: ribbon stroke-draw (about 900 ms).
  - 1400 ms onward: balloons rise slowly (4–8 s, linear-ish vertical motion plus sine sway; they are ambient, not focal).
  - Hearts come last as a gentle tail.

  This applies Carbon's "expressive for important moments" and NN/g's "shortest that isn't jarring" to each beat, not to the whole sequence. This is my inference, not a sourced recipe.
- Never fire more than two "loud" effects (big, fast, high-contrast) in the same 300 ms window. Ambient effects (balloons, slow hearts) can run under a loud one.
- Stagger: 30–80 ms per item for word-by-word or list reveals, and 60–120 ms for larger objects such as flowers. Cap total stagger so the last item starts within about 600–800 ms of the first. This keeps the NN/g sub-500 ms per-element feel while letting the sequence read as a cascade. Inference, not sourced.
- Disney's principles as they apply here:
  - **Anticipation:** candle flame leans or stretches slightly before going out; envelope flap lifts about 2° before opening.
  - **Follow-through/overlap:** smoke continues after the flame dies; ribbon tails settle after the draw.
  - **Squash and stretch:** balloons at launch, hearts popping in (scale 0 → 1.15 → 1).
  - **Slow in/slow out:** easing.
  - **Secondary action:** gentle ornament sway during the finale.

  No primary 2019+ source on "Disney's 12 principles for UI" was fetched; see Gaps.
- Reduced motion: skip confetti, balloons, hearts and poppers. Replace the clip-path sweep with a 200–300 ms opacity fade. Keep the candle-out state change (it is meaningful feedback) but make the smoke static or a short fade.

### Gaps
- Apple HIG Motion and m3.material.io token pages were client-rendered and returned no content. The M3 cubic-bezier values above come from third-party ports and **two sources disagree on the "emphasized decelerate" curve**, so verify before quoting.
- The Carbon "Choreography" sub-page was not retrieved, so no sourced stagger numbers.
- Val Head's and Rachel Nabors' writing was not fetched in this pass. No sourced quotes from them.
- No primary 2019–2026 source specifically mapping Disney's 12 principles to web UI was retrieved.

---

## 2. Confetti and particle systems: physics, counts, palettes, canvas performance, libraries

### Takeaway
Credible confetti uses an initial velocity burst with per-frame multiplicative decay (drag), constant gravity, sinusoidal or noise-based horizontal wobble, and a "tilt/flip" that scales one axis by cos(angle) to fake 3D tumbling. Real paper confetti does rotate about a horizontal axis, which slows its fall and adds sideways drift. canvas-confetti (ISC licence, single browser dist file, built-in `disableForReducedMotion`, optional worker rendering) is the pragmatic locally-bundled option. A hand-rolled loop of about 150–250 particles is also easy.

### Cited Findings
**Physics**
- Physics basis: falling paper strips start rotating about a horizontal axis after a short time. This slows vertical velocity relative to free fall and adds a horizontal component. Rotation rate and fall angle depend on strip size and mass. — [arXiv 2208.03695 (2022)](https://arxiv.org/abs/2208.03695)
- Varun Vachhar's confetti (19 Dec 2020) uses this model:
  - position += velocity each frame, with gravity added to y;
  - velocity *= decay each frame (0.94);
  - gravity 3 in the example ("too little looks weightless, too much and particles don't travel far");
  - smooth 2D noise added to x for air drift;
  - random initial tilt, nudged by noise with at most π/16 per update;
  - default particleCount 90.

  Launch speed scales with the distance to a random target point, mapped to 10–100% of base velocity. — [varun.ca/confetti](https://varun.ca/confetti/)
- A sine-wave wobble phase drives horizontal sway. The rectangle's height is scaled by cos(wobble angle) so the paper appears to turn edge-on. — [DEV: Confetti isn't an animation, it's an array of paper scraps](https://dev.to/dev48v/confetti-isnt-an-animation-its-an-array-of-paper-scraps-each-a-bag-of-numbers-one-loop-nudges-3084)
- tsParticles treats "tilt" as a perspective deformation while spinning about the centre. "Roll" and "wobble" are separate options. — [DEV: realistic confetti with tsParticles](https://dev.to/matteobruni/how-to-create-beautiful-and-realistic-confetti-animation-with-tsparticles-1lkm)

**canvas-confetti (catdad)**
- Licence ISC. — [GitHub: catdad/canvas-confetti](https://github.com/catdad/canvas-confetti)
- Defaults:
  - `particleCount` 50, `angle` 90, `spread` 45, `startVelocity` 45;
  - `decay` 0.9, `gravity` 1, `drift` 0, `ticks` 200;
  - `origin` {x:.5, y:.5}, `scalar` 1, `zIndex` 100;
  - `flat` false (true disables tilt/wobble);
  - `disableForReducedMotion` false;
  - `colors` takes an array of hex strings;
  - default shapes are an even mix of squares and circles.

  — [GitHub README](https://github.com/catdad/canvas-confetti)
- `confetti()` returns a Promise that resolves when the animation ends. Calling it again mid-animation adds particles to the running animation. `confetti.reset()` clears everything. — [README](https://github.com/catdad/canvas-confetti)
- `confetti.create(canvas, {resize, useWorker, disableForReducedMotion})` renders to your own canvas. With `useWorker: true`, the canvas is transferred to a worker ("I own your canvas now"), so you can't draw on it from the main thread. Unsupported browsers ignore the option. — [README](https://github.com/catdad/canvas-confetti)
- `confetti.shapeFromPath({path})` makes single-colour filled shapes from an SVG path (needs Path2D; cache the result because computing the matrix is expensive). `confetti.shapeFromText({text, scalar})` rasterises emoji or text, e.g. hearts. — [README](https://github.com/catdad/canvas-confetti)
- The browser build is `dist/confetti.browser.min.js` (README cites jsDelivr v1.9.4 and exposes `window.confetti`). It can be downloaded and served locally; nothing in the README requires a CDN. — [README](https://github.com/catdad/canvas-confetti)
- Package size is reported as 92.4 kB (unclear if packed or unpacked). This is a third-party aggregator figure, unverified. — [npm-compare](https://npm-compare.com/canvas-confetti)
- The reduced-motion flag is combined globally and per call in the source (`globalDisableForReducedMotion`). — [socket.dev diff 1.2.0](https://socket.dev/npm/package/canvas-confetti/diff/1.2.0)
- Alternatives: tsParticles has a confetti preset ([@tsparticles/confetti README](https://unpkg.com/@tsparticles/confetti@4.6.0/README.md)). js-confetti and party.js were not researched in this pass.

### Inferences
- **Gold confetti palette, suggested.** Mix 3–4 metallic tones with one accent, e.g. `#D4AF37`, `#F5D67B`, `#B8860B`, `#FFF4D6`, plus a blush pink. Fake the metallic sheen by modulating lightness with |cos(tilt)|, so pieces "flash" as they flip. This follows from the cos-scaling flip technique above; the colours themselves are not sourced.
- **Phone particle budget (inference; no benchmark source found).** About 100–200 live confetti pieces plus about 30–60 hearts plus 2 popper bursts of about 60–80 is a safe ceiling for mid-range phones in Canvas 2D. Prefer `fillRect` and simple paths over `shadowBlur` (very expensive) and per-particle gradients.
- **Canvas performance checklist (standard practice; not individually sourced here):**
  - size the backing store as `canvas.width = cssWidth * Math.min(devicePixelRatio, 2)` and `ctx.setTransform(dpr,0,0,dpr,0,0)` (capping DPR at 2 saves fill-rate on 3× phones);
  - reuse particle objects from a pool rather than allocating per burst;
  - use one rAF loop shared by all canvas effects;
  - stop the loop when no particles are alive, on `visibilitychange` to hidden, and when the canvas is off-screen (IntersectionObserver);
  - use delta-time integration so 120 Hz screens don't run double-speed;
  - make the canvas `pointer-events:none`.
- Use canvas-confetti's `create()` on a dedicated full-screen canvas. Set `disableForReducedMotion: true` globally, and `flat: false` for paper realism. Lower `gravity` (about 0.6–0.8) and raise `ticks` (about 300–400) for a slower, dreamier romantic fall. Use `scalar` 0.8–1.2 for variety. `shapeFromText({text:'❤', scalar})` gives heart confetti without a second system.
- `useWorker: true` moves rendering off the main thread. That helps when SVG/CSS animations run in parallel, but it does not help if you need to draw on the same canvas yourself.

### Gaps
- No primary source with measured particle-count benchmarks for phones in Canvas 2D.
- js-confetti and party.js (sizes, licences, reduced-motion handling) were not verified in this pass.
- The exact minified size of `confetti.browser.min.js` was not verified from the registry.

---

## 3. Candle flames (flicker, glow) and smoke

### Takeaway
Realistic flames layer 2–3 shapes (outer orange/transparent, inner yellow-white core, blue base) with radial gradients and a soft glow. They animate with non-periodic jitter (layered sines at incommensurate frequencies or noise), not a single repeating keyframe, so the loop is never noticeable. No authoritative 2019+ tutorial on noise-driven SVG flame was found; most material is CodePen-level.

### Cited Findings
- Pure-CSS candle tutorials use `::before`/`::after` pseudo-elements for flame and glow layers, animated with transforms and gradients. — [TutorialsPoint: candle animation using CSS](https://www.tutorialspoint.com/article/how-to-create-candle-animation-effect-using-css)
- Tobin Titus's CodePen series tries "science-informed" CSS flames: layered red/orange flame elements and randomised opacity on a highlight layer for depth. The author says it doesn't yet match a real flame. — [CodePen tobint](https://codepen.io/tobint/pen/KQvqrQ) (series also at [qxPmJp](https://codepen.io/tobint/pen/qxPmJp))
- Roundups list a JS-driven "Flame in the Wind" (Blake Bowen) as a more realistic option and include SVG fire animations. — [Speckyboy flame snippets](https://speckyboy.com/flame-effects-code-snippets.md); [Designbeep CSS flame animations](https://designbeep.com/?p=95140)

### Inferences
- **Flicker technique for an SVG cake (proposed).** Per candle, drive `transform: scale(sx, sy) skewX(k)` with `transform-origin` at the wick base, from a cheap noise function:
  - `n(t) = 0.5*sin(t*7.3) + 0.3*sin(t*13.1 + φ) + 0.2*sin(t*23.7 + φ2)`;
  - map to sy ∈ [0.92, 1.08], sx ∈ [0.96, 1.03], skew ±3°;
  - use a different φ per candle so they don't flicker in sync.

  Pair this with a glow element (radial gradient circle, `mix-blend-mode: screen`, opacity 0.5–0.8) whose opacity follows the same noise, scaled down. Inference.
- An SVG `feTurbulence` + `feDisplacementMap` filter with animated `baseFrequency` or `seed` gives organic edge wobble, but filters are expensive on mobile. Apply it only to the small flame region, or skip it. Inference; no benchmark found.
- **Blow-out choreography per candle (about 600–800 ms each).**
  - Anticipation: the flame leans away from the "breath" direction, skewX 10–15° over about 120 ms, and stretches.
  - Shrink to scaleY 0 and fade over about 150–200 ms (ease-in, since it is exiting).
  - Glow fades over about 300 ms.
  - Then 2–4 smoke wisps rise.

  Stagger candles 250–400 ms apart if they are blown out by a single tap or blow.
- **Smoke.**
  - SVG: a thin grey path with `stroke-dasharray` drawn upward, with translateY −30 to −60 px, scaleX widening, opacity 0.6 → 0 and blur over about 1.2–2 s (ease-out).
  - Canvas: 10–20 soft circles per wick with upward velocity, slight sine sway, radius growth and alpha decay (pre-render one blurred sprite to an offscreen canvas and `drawImage` it rather than using `shadowBlur`).
- After blow-out, a brief overall scene dim (about 10–15% darker, 300 ms) followed by the burst sells the "lights out → celebration" contrast. This is classic anticipation; inference.

### Gaps
- No authoritative or primary tutorial (2019–2026) on noise-driven SVG/CSS flame flicker or performance numbers for `feTurbulence` on mobile was found. Recommendations above are inferred.

---

## 4. Microphone "blow out the candles"

### Takeaway
The standard pattern is `getUserMedia({audio:true})` → `AudioContext` → `MediaStreamSource` → `AnalyserNode`, sampled each frame. A blow is loud, broadband, low-frequency-heavy noise sustained for 100–300 ms+, so detection needs a threshold plus a minimum duration (and ideally a low-frequency energy ratio) to avoid false positives from speech or bumps. getUserMedia needs a secure context. MDN lists `file:///` and `localhost` as secure, and HTTPS static hosts work. iOS needs a user gesture for the AudioContext, and has had problems in home-screen (standalone) mode. Always keep tap as the primary path, with the mic as an opt-in extra.

### Cited Findings
- `getUserMedia` is only available in secure contexts. In insecure contexts, `navigator.mediaDevices` is `undefined`, so calling it throws a TypeError. MDN: "A secure context is, in short, a page loaded using HTTPS or the `file:///` URL scheme, or a page loaded from `localhost`." — [MDN: getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- Sandboxed iframes without `allow-same-origin`, origin-less `data:`/`blob:` URLs typed by the user, and `srcdoc` frames can't call it. Cross-origin iframes need `allow="microphone"` (Permissions-Policy `microphone`). — [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- The user must grant permission at least the first time. The promise may **never resolve or reject** if the user ignores the prompt, so UI must not block on it. — [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- Errors to handle: NotAllowedError (denied or insecure), NotFoundError (no mic), NotReadableError (hardware/OS failure), OverconstrainedError, AbortError, SecurityError, TypeError. — [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- Browsers must show a recording indicator while the mic is in use. — [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- **Volume measurement:**
  - connect the stream source to an AnalyserNode and do **not** connect it to `destination` (avoids feedback);
  - allocate `Float32Array(analyser.fftSize)`;
  - each frame call `getFloatTimeDomainData` and compute RMS = sqrt(mean(x²)).

  The author notes speech detection works better on frequency-domain data limited to voice bands. — [James Fisher: Measuring audio volume in JavaScript (2021)](https://jameshfisher.com/2021/01/18/measuring-audio-volume-in-javascript)
- AnalyserNode exposes `getByteFrequencyData`/`getFloatFrequencyData` for band energy. — [MDN: Visualizations with Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API)
- Existing implementation: the ROUSOKU sketch lets users blow out a candle via the mic; its author notes the demo may not work in every environment. — [GitHub: budoucha/ROUSOKU](https://github.com/budoucha/ROUSOKU)
- **iOS Safari (WebKit bug and forum reports, anecdotal):**
  - iOS has always required a user gesture to start an AudioContext. — [WebKit bug 177292](https://bugs.webkit.org/show_bug.cgi?id=177292)
  - Answering the getUserMedia permission prompt does not appear to count as a user gesture for audio. — [Apple Developer Forums 690568](https://developer.apple.com/forums/thread/690568)
  - Home-screen PWA on iOS 26: Web Audio works only on first run, and `AudioContext.resume()` can hang after relaunch. — [WebKit bug 291892](https://bugs.webkit.org/show_bug.cgi?id=291892)
  - An AudioContext can start in an "interrupted" state where `resume()` fails. — [WebKit bug 273511](https://bugs.webkit.org/show_bug.cgi?id=273511)
  - Older (2017–2019) reports say getUserMedia was absent in iOS home-screen web apps; this may be outdated. — [WebKit bug 185448](https://bugs.webkit.org/show_bug.cgi?id=185448)
  - Starting audio inside a touch handler is the recommended workaround. — [WebKit bug 240646](https://bugs.webkit.org/show_bug.cgi?id=240646)

### Inferences
- **Detection recipe (inference; thresholds must be tuned on real devices):**
  - Request `{audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}}`, because noise suppression is designed to remove exactly the breath noise you want (constraint names not verified in this pass; see Gaps).
  - Set `fftSize` 1024–2048 and `smoothingTimeConstant` about 0.2–0.5.
  - Each frame, compute (a) RMS from time-domain data and (b) the ratio of energy below about 500 Hz–1 kHz to total energy.
  - Calibrate a noise floor over the first ~500 ms (median RMS).
  - Trigger when RMS > max(floor × 3–4, absolute minimum) **and** the low-band ratio is high **and** the condition holds for ≥ 150–250 ms.
  - Then apply a refractory period of about 400–600 ms so one breath puts out one candle (or a strong, long breath puts out all three, staggered).
  - Use a "flame lean" proportional to current RMS before the threshold. This gives continuous feedback that the mic is hearing them, which is also a good debug aid.
- **False positives:** speech, laughter, music from the page's own speakers (stop or duck music while listening, or rely on echo cancellation), handling noise, wind. The duration gate plus the low-frequency ratio filters most voiced speech (harmonic, energy spread across the voice band). Inference.
- **Permission UX:**
  - Never auto-prompt.
  - Show a secondary button such as "🎤 Blow into your mic", with a one-line privacy note ("Audio is analysed on this device only and never recorded or sent anywhere").
  - Keep the primary "tap the candles" instruction visible throughout.
  - Create and `resume()` the AudioContext inside that same click handler (iOS gesture rule), then call getUserMedia.
  - On any error, or if there is no response after ~8 s, silently fall back to tap.
  - Stop all tracks (`stream.getTracks().forEach(t=>t.stop())`) as soon as the candles are out, so the browser's recording indicator disappears.
- **file:// behaviour.** MDN lists `file:///` as a secure context, but browser behaviour differs in practice (permission persistence and prompts). Also, `fetch()`/XHR of local audio files usually fails under file:// in Chromium (an opaque origin), so `decodeAudioData` from fetched files breaks. Use `<audio src>` elements or host over HTTPS/localhost. This is my inference from general platform knowledge, not verified in this pass; see Gaps.

### Gaps
- No published, tested blow-detection thresholds (dB/RMS values, frequency cut-offs) were found. The ROUSOKU source code was not inspected.
- The `echoCancellation`/`noiseSuppression`/`autoGainControl` constraints were not covered on the MDN getUserMedia page (they are on the MediaTrackConstraints page, which wasn't fetched). Their exact effect on breath detection is unverified.
- Current (2025–2026) iOS Safari behaviour of getUserMedia under `file://` and in standalone PWAs isn't confirmed by an official Apple statement. The evidence is WebKit bug reports.
- Per-browser behaviour of getUserMedia under file:// (Chrome, Firefox, Safari) was not tested or verified beyond MDN's general statement.

---

## 5. String/rope physics for swinging ornaments; cheap CSS alternatives

### Takeaway
Verlet integration with distance constraints (iterated 5–20 times per frame) is the standard, stable, tiny-code way to do ropes in Canvas. For a handful of ornaments on strings, a single damped pendulum per ornament, or a CSS `rotate` keyframe with `transform-origin` at the hook, is cheaper and usually enough.

### Cited Findings
- guerrillacontra's html5-es6-physics-rope is an interactive 2D canvas rope using "stabilized Verlet integration" with motion blur, ES6, with a CodePen demo. — [GitHub: guerrillacontra/html5-es6-physics-rope](https://github.com/guerrillacontra/html5-es6-physics-rope); [CodePen](https://codepen.io/guerrillacontra/pen/XPZeww)
- Step-by-step rope from vector helpers through Verlet integration and constraints. — [explosion-scratch: rope simulation](https://explosion-scratch.github.io/blog/rope-simulation)
- Building a Verlet engine in JS from scratch. — [Better Programming: Making a Verlet Physics Engine in JavaScript](https://betterprogramming.pub/making-a-verlet-physics-engine-in-javascript-1dff066d7bc5)
- Simple rope Verlet gist with animation loop. — [gist shshaw](https://gist.github.com/shshaw/6db07c4c1dfc6f1b6269d3d75a63ac98)
- Verlet rope write-up (an example, not a tutorial). — [Jonathan Whiting: Verlet Rope](https://jonathanwhiting.com/writing/blog/verlet_rope)
- Verly.js docs (a Verlet library). — [Verly.js](https://anuraghazra.github.io/Verly.js/docs)

### Inferences
- **Minimal Verlet (inference, standard algorithm).**
  - Each point stores `x, y, px, py`.
  - Each step: `vx=(x-px)*damping; vy=(y-py)*damping; px=x; py=y; x+=vx; y+=vy+g*dt²`.
  - Then for N iterations, for each segment, move both ends toward rest length; pinned points stay fixed.
  - Damping 0.98–0.995. 5–10 iterations is plenty for 8–12 segments.
  - Render the string as a quadratic-curve path and attach the ornament sprite at the last point, rotated to the last segment's angle.
- **Cheaper damped pendulum (for SVG/DOM ornaments).** `θ'' = -(g/L)·sin θ − c·θ'`, integrated per frame. Apply as `transform: rotate(θ)` with `transform-origin` at the hook. Tap or scroll velocity adds an impulse to θ'. Use different L per ornament for natural de-sync.
- **Pure CSS.** A `@keyframes sway { from{rotate:-4deg} to{rotate:4deg} }` with `animation: sway 2.8s ease-in-out infinite alternate`, using a different duration (2.4–3.6 s) and negative `animation-delay` per ornament to desync. Add a child element with a smaller, phase-shifted sway for follow-through on a two-part ornament. Under reduced motion, freeze at a 1–2° static tilt.

### Gaps
- No 2019–2026 performance comparison of Verlet canvas ropes versus CSS for a small number of ornaments was found. Licences of the listed repos were not checked.

---

## 6. Handwriting/signature reveals and readable reveal speeds

### Takeaway
For true handwriting, trace a single-line "skeleton" path per stroke and animate `stroke-dashoffset` (use `pathLength="1"` to avoid measuring). For filled handwritten-font outlines, which have variable width, use the **mask technique**: a thick white stroked path inside an SVG `<mask>` is drawn with dashoffset and progressively uncovers the filled glyph. Sequence strokes with per-path delays to simulate pen lifts.

### Cited Findings
- **Mask technique (CSS-Tricks, Trapti Rahangdale, 11 Sep 2020):**
  - calligraphy glyphs have uneven widths, so they aren't true strokes;
  - convert the text to filled outlines (bottom layer) and hand-trace unfilled paths with a thick stroke (about 5–7 units) as a mask per letter;
  - animate the mask stroke's `stroke-dashoffset` from 1000 to 0, e.g. `animation: strokeOffset 1s linear forwards`;
  - JS alternative: set dasharray/dashoffset to `getTotalLength()`;
  - a reader comment notes per-path `animation-delay` creates the gaps between letters, and points to `pathLength` to avoid hand-computed dash values.

  — [CSS-Tricks: animating calligraphy/handwriting with SVG masks](https://css-tricks.com/?p=320370)
- `pathLength` normalises path length, so `stroke-dasharray:1; stroke-dashoffset:1 → 0` works for any path without JS measurement. — [Stefan Judis: pathLength makes SVG path animations easier](https://www.stefanjudis.com/blog/pathlength-makes-makes-svg-path-animations-easier-to-manage)
- If you avoid JS, compute the path length once and hard-code it in CSS. — [CSS-Tricks (search snippet, p=271643/related)](https://css-tricks.com/?p=271643)
- Filled text/shapes are "not particularly suitable" for stroke-based handwriting animation. Trace single-line strokes instead. — [SVGator: handwriting effect basics](https://www.svgator.com/tutorials/how-to-create-a-handwriting-effect-basics); [SVGator advanced](https://www.svgator.com/tutorials/how-to-create-a-handwriting-effect-advanced)
- Chaining keyframes or delays for sequential signature strokes. — [Tuts+: animating your own SVG signature](https://webdesign.tutsplus.com/sign-on-the-dotted-line-animating-your-own-svg-signature--cms-23846t)
- Codrops kinetic SVG typography tutorial (letters animated via SVG). — [Codrops: Bringing Letters to Life](https://tympanus.net/codrops/?p=69995)

### Inferences
- **Readable speeds (inference; no sourced reading-rate figure found).**
  - Handwriting reveal: about 80–150 ms per letter for short phrases (one-line "Happy Birthday" in about 1.2–1.8 s). Use roughly constant pen speed (stroke duration proportional to stroke length) with 40–80 ms "pen-lift" gaps. Easing per stroke should be linear or gentle ease-in-out, since pen speed is roughly constant.
  - Word-by-word ink-spread text: 60–120 ms stagger per word with each word's own reveal of about 300–500 ms (blur 6px→0, opacity 0→1, slight letter-spacing settle). A sentence of 12 words therefore completes within about 1.5–2 s, so it reads as "being written" without making the reader wait.
- **Clip-path "Happy Birthday" sweep.** Animate `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` over 600–900 ms with a decelerate curve. Adding a soft feathered edge needs a mask-image gradient instead of clip-path (clip-path edges are hard). Prefer `mask-image: linear-gradient(...)` with animated `mask-position` for an ink-like soft edge.
- Variable fonts: animating the `wght` axis (e.g. 200 → 600) after a stroke-draw can mimic ink pooling. Unsourced in this pass.
- Reduced motion: show the text immediately with a 200 ms fade.

### Gaps
- No source found giving evidence-based reading-speed thresholds for animated text reveals.
- Variable-font axis animation techniques for handwriting were not researched with sources.

---

## 7. Sound design for celebrations (SFX, layering, ducking, experience length)

### Takeaway
Use the Web Audio API with a GainNode per bus (music, SFX). Duck music by about 6–10 dB for the length of key SFX using `setTargetAtTime` (timeConstant ≈ desired fade / 3). All audio must start from a user gesture on iOS. The tap that blows out the first candle is the ideal unlock point.

### Cited Findings
- `AudioParam.setTargetAtTime(target, startTime, timeConstant)` approaches the target exponentially. After 1τ it is 63.2% of the way, after 3τ 95.0%, after 5τ 99.3%. For a fade that is "done" in time T, use τ ≈ T/3. It never exactly reaches the target. Use `exponentialRampToValueAtTime` when an exact value at an exact time is required (it fails with 0 values). — [MDN: AudioParam.setTargetAtTime](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime)
- MDN example: a GainNode between a `MediaElementAudioSourceNode` and the destination, faded with `setTargetAtTime(…, ctx.currentTime + 1, 0.5)`. — [MDN setTargetAtTime](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime)
- iOS requires a user gesture to start an AudioContext or media element. — [WebKit bug 177292](https://bugs.webkit.org/show_bug.cgi?id=177292); see also [webrtcHacks: autoplay restrictions and WebRTC](https://webrtchacks.com/autoplay-restrictions-and-webrtc/)

### Inferences
- **Ducking pattern (inference).** On each loud SFX (popper, chime), call `musicGain.gain.setTargetAtTime(0.35, t, 0.03)`, then `setTargetAtTime(1.0, t + sfxDur, 0.25)`. That is about a 9 dB dip with a fast attack (~90 ms to 95%) and a gentle release (~750 ms).
- **Finale SFX layering (inference):**
  - soft "fff" breath or whoosh per candle (short, 150–300 ms);
  - a pop per popper (randomise playbackRate 0.9–1.1 so repeats don't sound identical);
  - a single sparkly chime timed to the "Happy Birthday" reveal (the focal beat);
  - no SFX for ambient elements (balloons, falling confetti), to avoid clutter.

  Keep SFX peaks below music peaks once the music is ducked.
- **file:// constraint.** Loading SFX via `fetch()` + `decodeAudioData` typically fails from file:// in Chromium. For file:// robustness, use `<audio>` elements, routed via `createMediaElementSource` if you need gain, or serve over HTTPS or localhost. Inference; not verified in this pass.
- Provide a visible mute toggle. Respect that the user may be in public, so don't start loud audio before an explicit tap.
- **Experience length (inference).** NN/g's guidance that frequently seen animations must be short ([NN/g](https://www.nngroup.com/articles/animation-duration/)) and Carbon's "expressive = occasional" ([Carbon](https://carbondesignsystem.com/elements/motion/overview/)) support keeping the finale's loud phase to about 3–4 s. After that, let ambient elements (balloons, slow hearts, flame-less smoke) decay over 5–10 s into a calm, readable final state. Offer a "replay" button rather than looping.

### Gaps
- No sourced guidance found specifically on dB amounts for ducking in web experiences, or on ideal total length for celebratory microsites. The figures above are inferences.
- iOS silent-switch behaviour for Web Audio versus `<audio>` elements was not researched.
