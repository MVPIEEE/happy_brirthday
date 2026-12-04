# Fix the friction, then let the letter lead

The site already has more spectacle than most award-recognised love microsites. The largest gains now come from three things rather than from new effects. First, **delivery and reliability**: a local-file site will not run properly on the recipient's phone, so it must be hosted over HTTPS. Second, **removing "negative peaks"**: blocked or blasting audio, jank in the WebGL chapters, controls that jump under the iOS toolbar, and unclear taps in the garden. Third, **emotional calibration**: make the letter the clear emotional climax, keep the writing specific and low-pressure, and end on a quiet screen the recipient can keep or come back to, rather than on fading confetti. The research behind this is consistent. People remember an experience mostly by its most intense moment and its ending, and a moment of confusion counts as a peak too ([NN/g](https://www.nngroup.com/articles/peak-end-rule/)). Recipients strongly prefer sentimental, personal gifts, which is what this site is ([ScienceDaily](https://sciencedaily.com/releases/2017/07/170725100701.htm)). And people who write sincere notes consistently overestimate how awkward the recipient will feel ([PubMed](https://pubmed.ncbi.nlm.nih.gov/29949445/)). Microphone candle-blowing is feasible, but it should be an opt-in extra on top of tapping, never a replacement. The prioritised table near the end maps every recommendation to an existing feature.

**How to read this report.** A claim with a linked source is a sourced finding. Anything tagged *(inference)* is the research team's reasoning, an extrapolation from adjacent evidence, or a number that still needs tuning on a real device. Many iOS 26 findings come from WebKit bug reports and Apple forum threads, not official documentation. Treat them as symptoms to test for, not confirmed behaviour.

## Memory keeps two moments: the peak and the ending

Don Norman's model splits emotional design into three levels. The **visceral** level is the immediate reaction to look and sound. The **behavioral** level is the pleasure of things working. The **reflective** level is meaning and memory. He argues good design must work on all three at once ([Wikipedia: Emotional Design](https://en.wikipedia.org/wiki/Emotional_Design); [jnd.org](https://jnd.org/emotional-design/)). Mapped onto this site *(inference)*: the shatter, rain, pencil textures and music are visceral; whether every tap, scroll and sound works is behavioral; and the portraits, wishes and letter are reflective. The reflective layer is what the recipient will remember and retell, so **the words matter more than the shaders**.

The peak-end rule says people remember experiences "as a series of snapshots rather than a complete catalogue". In Kahneman's cold-water study, **about 80% of participants chose to repeat a longer, more uncomfortable trial** because it ended slightly better ([NN/g](https://www.nngroup.com/articles/peak-end-rule/)). NN/g's practical corollary matters most here: **"moments of confusion and frustration also act as peaks"**, so fix negative moments first, celebrate at the end of a flow, and close cleanly without hooks or "please don't go" prompts ([NN/g](https://www.nngroup.com/articles/peak-end-rule/)). People also tend to ignore how long an experience lasted when they remember it ([Smashing Magazine](https://www.smashingmagazine.com/2016/08/user-memory-design-how-to-design-for-experiences-that-last/)). So the site does not need to be long. A 3–6 minute first run is probably plenty *(inference; no study of greeting-microsite length was found)*.

Two further findings shape the arc. Anticipation is a pleasure in itself, and it matters most when the main event is short ([Kumar et al. 2014](https://sites.broadviewpress.com/source/wp-content/uploads/sites/115/2020/05/KumarEtAl_Waiting-for-Merlot.pdf)). That favours the closed book cover and the sealed envelope. Surprise, on the other hand, **amplifies whichever emotion follows, good or bad** ([Mellers et al. 2012](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2012-surprise-a-belief-or-an-emotion_3.pdf)). For a crush, that means putting surprise into the *visuals* (shatter, confetti) and keeping the *emotional* content gentle and predictable in tone *(inference)*.

Gift-giving research supports the site's core idea. Givers pick safe, preference-matching gifts over sentimental ones more often than recipients want. In two scenarios, **79% and 96% of recipients preferred the sentimental option** ([TIME](https://time.com/4878030/what-to-get-present-gift/); [ScienceDaily](https://sciencedaily.com/releases/2017/07/170725100701.htm)). Two cautions apply. First, recipients pay little attention to how much thought went into a gift unless something prompts them to consider it ([PubMed, Zhang & Epley 2012](https://pubmed.ncbi.nlm.nih.gov/22774790/)). Second, givers over-focus on the "wow" of the reveal, while recipients care about value over time ([APS](https://www.psychologicalscience.org/news/releases/good-gift-givers-think-beyond-the-big-reveal.html)). The "handmade effect" (handmade items read as containing the maker's love) holds for loved ones but not for more distant recipients ([ScienceDaily](https://sciencedaily.com/releases/2015/03/150324111544.htm)). So with a crush, let the craft speak for itself. At most, add a single one-line caption such as "drawn by hand over a few evenings" under the portraits, never a list of the effort involved *(inference)*.

**Recommended arc mapped to the existing chapters** *(inference, built from the findings above)*:

| Stage | Existing chapter | Change |
|---|---|---|
| Anticipation | Book cover | Hold for one beat before the shatter. |
| Opening visceral peak | Glass-shatter reveal | Must be flawless on the phone; a stutter here becomes a negative peak. |
| Rising warmth | Ink and ribbon chapter | Keep text short and playful. |
| Being seen | Portrait spreads | No change. |
| Memory | Rain-on-glass photos | Follow with something bright so the melancholy doesn't linger. |
| Agency and play | Garden of wishes | The finished heart should lead visually to the envelope. |
| Emotional climax | Letter | Lower the music, no competing motion, comfortable reading size. |
| Warm resolution | Cake | A ritual the recipient performs, which shifts the focus back to their day after the letter. |
| Afterglow | **New** final card | Replay, "read the letter again", a keepsake to save, and an optional, no-pressure way to respond. |

## Award-winning love sites use one metaphor, one tactile gesture, and a secret reward

No awarded *birthday-specific* personal microsite was found. The nearest recognised work shares a pattern. **Love Lost** by Jam3 (Awwwards Site of the Day, 2018) splits the experience into **five phases of interactive poetry** and relies on click-and-hold and a pointer spotlight ([Awwwards](https://www.awwwards.com/sites/love-lost)). **Shaky Love** (Honorable Mention, 2026) uses a brief opening flash, watercolour shaders, and a **rare card drop that switches the whole palette**, and it ends on a "Love Passport" summary drawer ([Awwwards](https://www.awwwards.com/sites/shaky-love)). In **Purr and the City** (Valentine's 2026), visitors find hidden pairs to unlock rewards ([Awwwards](https://www.awwwards.com/sites/valentines-day)). **Dear Mum** (2013) is the closest structural match: "a beautiful scrolling love letter" ([Awwwards](https://www.awwwards.com/sites/dear-mum-1)). Google's 2021 birthday Doodle turned a candle on a cake into a letter of the logo ([9to5Google](https://9to5google.com/2021/09/26/google-23rd-birthday-doodle/)).

The site already follows most of this pattern. The red thread forming a heart is its collect-and-unlock reward. The ideas worth borrowing *(inference)* are:

- **Press-and-hold** with a progress ring for the cover shatter or the envelope flap, instead of a plain tap. This adds deliberate, tactile weight.
- A small **"secret" reward** once all ten wishes are found, such as a palette warming or one hidden extra line.
- An **end-of-experience keepsake panel** modelled on Shaky Love's Passport.
- **Extending the red thread** as connective tissue between chapters, echoing how award-winning studio sites read as "one continuous world" ([Webby: Active Theory](https://www.webbyawards.com/crafted-with-code/active-theory)).

Scroll-storytelling research supplies the guardrails. NN/g found that scrolljacking, meaning changes to scroll speed or direction, left most participants disoriented. Problems were worse on mobile, and the worst case was reading animated text while scroll behaviour was altered. Its verdict: **"scrolljacking leads to more user pain than benefits"** ([NN/g](https://www.nngroup.com/articles/scrolljacking-101/)). The Pudding advises mobile-first planning, short step counts, and **not using `vh` for step heights**, because mobile toolbars change the viewport mid-scroll ([The Pudding](https://pudding.cool/process/responsive-scrollytelling/)).

For the ink and river chapter, the transferable production model is NRK's use of **native CSS scroll-driven animations**: `animation-timeline: view()` with `animation-range`, feature-detected, with reduced motion respected in both CSS and JS. NRK measured about **1 ms per task with JS versus about 0.16 ms with scroll-driven animations** at 6x CPU slowdown ([Chrome Developers: NRK](https://developer.chrome.com/blog/nrk-casestudy?hl=en)). These animations shipped in **Safari 26.0 (September 2025)** and have been in Chrome since 115. Firefox still has them behind a flag, so `@supports` plus an IntersectionObserver fallback is required ([WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); [Chrome scrollytelling guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling)). One ordering detail is easy to miss: declare `animation-timeline` *after* the `animation` shorthand, because the shorthand resets it ([WebKit guide](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)).

The practical rules *(inference)*:

- Pin and scrub scenes with native scroll physics. Never smooth-scroll or speed-alter on mobile.
- Keep the letter text out of any scrubbed animation.
- Use NRK's "trigger on entering view, then play to completion" pattern for the envelope and finale, so they cannot be scrubbed backwards mid-gesture.

## The phone is where the gift breaks

### Local files will not survive the trip

On current iOS, an HTML file cannot be opened directly in Safari. The Files app's Quick Look preview **does not run JavaScript** ([Apple Community](https://discussions.apple.com/thread/256102223); [Convika iOS 26.3 test](https://convika.com/guides/html-file-missing-images-and-styles/)). On Android, opened files are rewritten to `content://` URIs, so relative image paths stop resolving ([GrapheneOS forum](https://discuss.grapheneos.org/d/21360-local-html-media-error); [SitePoint](https://www.sitepoint.com/community/t/simple-html-page-with-jpgs-will-no-longer-load-on-android-from-local-storage-previously-loaded-fine/488728)). A zipped site with WebGL, JS and audio will almost certainly break on the recipient's phone. Inlining everything into one HTML file adds about 33% for base64 and still lands in Quick Look on iOS *(inference)*. **A hosted HTTPS link is the only reliable delivery.** Hosting also enables `navigator.share` and avoids `fetch()` failures for local audio, both of which need a real origin *(inference)*.

### Audio: one synchronous call, the right element, and an honest mute

Chrome blocks sound until the user interacts. A Web Audio `AudioContext` created before that starts `suspended` and must be resumed. Chrome's advice is to never assume playback started: check the promise `play()` returns and show a Play button if it rejects ([Chrome autoplay policy](https://developer.chrome.com/blog/autoplay)). WebKit only counts a gesture if `play()` is a **direct result** of the tap handler ([WebKit](https://webkit.org/blog/6784/new-video-policies-for-ios/)).

In the "Open your gift" handler *(inference based on these sources)*:

1. If supported, set `navigator.audioSession.type = "playback"`.
2. Call `audio.play()` before any `await`, `fetch` or `setTimeout`.
3. Attach a `.catch()` that shows "tap for sound".

Use an `HTMLAudioElement` for the music rather than Web Audio. Under the default session type, a bare `AudioContext` resolves to `"ambient"`, the category the silent switch mutes, while a media element resolves to `"playback"` ([MDN Audio Session API](https://developer.mozilla.org/en-US/docs/Web/API/Audio_Session_API)). A WebKit engineer recommended setting `playback` to get past the silent switch ([WebKit bug 251532](https://bugs.webkit.org/show_bug.cgi?id=251532)).

Two more details matter. On iOS, `volume` is controlled by the hardware buttons and cannot be set from JS, so build mute on `muted` or `pause()` ([Apple legacy guide, not re-verified for iOS 26](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/Device-SpecificConsiderations/Device-SpecificConsiderations.html)). It follows *(inference)* that a gentle fade-in needs a Web Audio gain node, which brings back the silent-switch trade-off. The simpler route is to choose or edit a track that starts softly. Finally, pause on `visibilitychange`, and show a small "No sound? Check your silent switch" hint, because there is no API to detect the switch *(inference)*.

### Viewport and the bottom controls

Use `100svh` (with a `100vh` fallback) for the cover and for pinned scenes. Don't use `dvh`, which changes while scrolling and would shift scroll ranges. `svh`, `lvh` and `dvh` are supported from Safari 15.4 and Chrome 108 ([web.dev](https://web.dev/blog/viewport-units)).

iOS 26's floating "Liquid Glass" toolbar caused a cluster of reported bugs:

- Fixed content below the toolbar not rendering ([Apple forums 800798](https://developer.apple.com/forums/thread/800798)).
- Bottom-sticky elements detaching when the toolbar hides ([801028](https://developer.apple.com/forums/thread/801028)).
- Unclear `safe-area-inset-bottom` behaviour ([801694](https://developer.apple.com/forums/thread/801694)).

Some were reportedly fixed in 26.1 ([WebKit bug 297779](https://bugs.webkit.org/show_bug.cgi?id=297779)). The tuck-away bottom controls are exactly the kind of element affected. Give them `padding-bottom: max(12px, env(safe-area-inset-bottom))` with `viewport-fit=cover`, and test on real iOS 26 hardware in both tab-bar layouts *(inference)*. Also test inside the WhatsApp and Instagram in-app browsers, where viewport units have separate bugs ([WebKit bug 255708](https://bugs.webkit.org/show_bug.cgi?id=255708)).

To stop sideways wobble from off-screen petals and hearts, use `overflow-x: clip` rather than `hidden`. `hidden` creates a scroll container and breaks `position: sticky` ([Ben Frain](https://benfrain.com/?p=4829)). Never set `user-scalable=no`.

### WebGL: cap resolution, expect context loss, keep one context alive

MDN's WebGL guidance makes several points that apply to the river, rain and shatter chapters ([MDN WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)):

- Handle **`webglcontextlost`**, which fires when the GPU runs out of memory.
- Assume only **4096 px textures** are universally supported.
- Avoid unconditional `highp` in fragment shaders, which breaks on some older mobile GPUs.
- Never call `getError()` or `readPixels()` per frame, because they stall the whole page.
- Shrink the canvas backing store while keeping the CSS size. This is the easy speed-for-quality trade.

`navigator.deviceMemory` does not exist on Safari, and `prefers-reduced-data` ships nowhere ([caniuse](https://caniuse.com/mdn-api_navigator_devicememory); [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-data)). Low-end detection therefore has to measure performance at runtime.

The concrete recipe *(inference)*:

- Cap DPR at about 1.5. iPhones report 3, which means about 9x the pixel work of DPR 1.
- Measure median frame time over the first ~60 frames. Above ~20 ms, drop resolution, then fall back to a still image.
- Call `preventDefault()` in the context-lost handler and show the static fallback.
- **Keep only one WebGL context live at a time**, and stop each rAF loop when its chapter scrolls off-screen or the tab is hidden.
- Make all animation time-based. Low Power Mode is widely reported, though not verified here, to cap rAF at 30 fps.

### Taps and haptics

WCAG 2.2 AA requires **24×24 CSS px** targets or enough spacing. Aim for 44×44 for important controls ([W3C 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Make each of the ten garden objects a real `<button>`, and enlarge hit areas with padding or `::after`. Activate on `click`, which browsers suppress after a scroll, rather than `touchstart`. Give a pressed state within ~100 ms and use `touch-action: manipulation` *(inference)*.

Haptics are Android-only in practice. `navigator.vibrate()` is unimplemented on iOS, and WebKit opposes it. The only iOS route is the Safari 18 haptic on `<input type="checkbox" switch>` triggered through its label, which its users call a hack that may stop working ([Safari 18 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes); [Ionic issue](https://github.com/ionic-team/ionic-framework/issues/29942)). Use 10–30 ms pulses on Android, and make a visual "squish" the universal feedback *(inference)*.

## A finale needs beats, not a blast

Motion research gives the timing vocabulary. NN/g puts UI animation at **100–400 ms**, warns that "at 500 ms, animations start to feel like a drag", and says entering elements should use ease-out and exiting ones ease-in ([NN/g](https://www.nngroup.com/articles/animation-duration/)). IBM Carbon reserves slower, more vibrant **"expressive" motion for "occasional, important moments"** and publishes curves such as an expressive entrance of `cubic-bezier(0,0,0.3,1)` ([Carbon](https://carbondesignsystem.com/elements/motion/overview/)). A birthday finale qualifies. But the current 3.5 s run of poppers, balloons, hearts, ribbon, flowers, confetti, portrait and title risks being one undifferentiated blast with no focal point.

A proposed choreography *(inference; tune by eye)*:

| Time from last candle out | Beat |
|---|---|
| 0 ms | Let the last smoke wisp rise in a 300–400 ms near-still, ~10–15% dim. This is the anticipation that makes the release read. |
| ~350 ms | Poppers fire. |
| ~450–900 ms | "Happy Birthday" reveal: the single focal beat, using an expressive decelerate curve. A `mask-image` gradient gives a softer, ink-like edge than `clip-path`. |
| ~700 ms on | Gold confetti falls. |
| ~900–1600 ms | Portrait changes from grey to colour. |
| ~1100 ms on | Flowers bloom with 60–90 ms stagger. |
| ~1200 ms | Ribbon draws. |
| Ambient | Balloons and hearts rise slowly as an ambient tail. |

Two rules make this work. Allow no more than two loud effects in any 300 ms window. Then let everything decay over 5–10 s into a calm, readable final card, rather than looping. Offer replay instead *(inference)*.

### Confetti that feels like paper

Credible confetti combines an initial burst, per-frame velocity decay, gravity, and a wobble that scales one axis by `cos(angle)`, so each piece looks like it turns edge-on. Real paper strips do rotate about a horizontal axis, which slows their fall and adds drift ([arXiv 2208.03695](https://arxiv.org/abs/2208.03695); [varun.ca](https://varun.ca/confetti/)). The pragmatic choice is **canvas-confetti**: ISC licence, a single locally servable browser file, `disableForReducedMotion`, worker rendering, and `shapeFromText` for heart confetti. Its defaults are `gravity` 1, `decay` 0.9 and `ticks` 200 ([GitHub](https://github.com/catdad/canvas-confetti)). For a dreamier, romantic fall *(inference)*:

- Lower `gravity` to ~0.6–0.8 and raise `ticks` to ~300–400.
- Use 3–4 gold tones plus one blush accent, with lightness varied by tilt so pieces glint as they flip.
- Keep to roughly 100–200 live pieces on mid-range phones, with no `shadowBlur`.
- Cap DPR at 2, use one shared rAF loop, and stop it when no particles are alive.

### Candles and smoke

No authoritative flame tutorial was found. Most material is CodePen-level ([CodePen tobint](https://codepen.io/tobint/pen/KQvqrQ)). The recommended approach *(inference)*:

- **Flicker:** drive each SVG flame's scale and skew from a few summed sines at unrelated frequencies, with a different phase per candle so they never flicker in sync, plus a screen-blended glow that follows the same signal.
- **Blow-out:** a 120 ms lean and stretch away from the "breath", a 150–200 ms ease-in collapse, a 300 ms glow fade, then 2–4 smoke wisps.
- **Smoke:** pre-rendered blurred sprites rising and fading over 1.2–2 s.

### Microphone blowing, done safely

The pipeline is `getUserMedia` → `AudioContext` → `AnalyserNode`, computing RMS from time-domain data each frame without connecting to the speakers ([James Fisher](https://jameshfisher.com/2021/01/18/measuring-audio-volume-in-javascript); [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API)). It needs a secure context. MDN lists HTTPS, `localhost` and `file:///`. The permission promise **may never settle if the prompt is ignored**, so the UI must not wait on it ([MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)). On iOS, answering the permission prompt does not appear to count as a gesture for audio ([Apple forums 690568](https://developer.apple.com/forums/thread/690568)), and home-screen web apps on iOS 26 have reported Web Audio failures ([WebKit bug 291892](https://bugs.webkit.org/show_bug.cgi?id=291892)). An existing demo, ROUSOKU, warns that it may not work in every environment ([GitHub](https://github.com/budoucha/ROUSOKU)).

No published, tested thresholds exist, so the recipe below is *(inference)*:

- Request audio with noise suppression, echo cancellation and auto-gain off. Noise suppression is built to remove breath noise.
- Calibrate a noise floor over ~500 ms.
- Trigger when RMS exceeds 3–4x that floor, low-frequency energy dominates, and both hold for 150–250 ms. Add a ~500 ms refractory period so one breath puts out one candle.
- Lean the flame in proportion to the live RMS, so the recipient can see the mic hearing them.
- Pause the music while listening.
- Stop all tracks the moment the candles are out, so the recording indicator disappears.

Keep **"tap the candles"** as the visible primary path. Offer "Blow into your mic" as a secondary button with a one-line note that audio is analysed on the device and never recorded. Create the `AudioContext` inside that button's handler, and fall back silently to tapping on any error or after ~8 s.

### Sound and handwriting

For sound effects, duck the music with `setTargetAtTime`. A time constant of about one-third of the desired fade gives ~95% completion ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime)). A ~9 dB dip for poppers and one chime on the title reveal is plenty. Ambient effects need no sound *(inference)*.

For handwriting reveals, animate `stroke-dashoffset` with `pathLength="1"` so no measuring is needed ([Stefan Judis](https://www.stefanjudis.com/blog/pathlength-makes-makes-svg-path-animations-easier-to-manage)). Filled script fonts have variable width, so they need the **mask technique**: a thick stroked path inside an SVG mask uncovers the glyph ([CSS-Tricks](https://css-tricks.com/?p=320370)). Readable pacing is roughly 80–150 ms per letter, and 60–120 ms stagger per word for the ink-spread text *(inference; no reading-speed source found)*.

## Accessibility is the same work as polish

Most accessibility requirements here also remove negative peaks.

- **Reduced motion.** Phones expose `prefers-reduced-motion` from OS settings. "Reduce" should remove all non-essential movement, with parallax and zoom named as vestibular triggers. JS animations must listen for `change`, because only CSS updates automatically ([web.dev](https://web.dev/articles/prefers-reduced-motion)). Under reduced motion *(inference)*:
  - The shatter becomes a cross-fade.
  - Rain becomes a still frame.
  - Poppers, balloons, confetti and hearts are skipped.
  - The title fades in over 200–300 ms.
  - The candle-out state change stays, because it is meaningful feedback.

  An in-page "calm mode" toggle in the bottom controls helps people who never found the OS setting.
- **Flashing.** WCAG 2.3.1 caps flashing at **three per second**, with a separate test for saturated red ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). Avoid full-screen red-pink flashes and strobing lightning.
- **Audio control.** Audio lasting more than 3 s needs a pause or stop control, so the visible mute is a requirement, not decoration ([W3C 1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)).
- **Dialogs.** Use native `<dialog>` with `showModal()` for the floating wish letter and the love letter. It traps focus, closes on Escape, and returns focus to the tapped object ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)).
- **Contrast.** Text over photos needs **4.5:1** at the worst-case point ([W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Over the unpredictable rain refraction, that means a backing panel or scrim *(inference)*.
- **Readable letter.** Body text of at least 16 px, script fonts only for short headings, line length around 30–40 characters on phones, and pinch-zoom left on. If the letter is an image of real handwriting, include a real-text version alongside it *(inference)*.
- **Alt text and screen readers.** Describe personal photos by what matters emotionally. Hide decorative petals and WebGL canvases from screen readers with `aria-hidden`.

## Write to a crush so the reply can be anything

No peer-reviewed study covers confessing to a crush. The evidence comes from adjacent research plus practitioner advice. The adjacent research is encouraging:

- Letter writers underestimate how happy recipients will be and **overestimate how awkward they will feel** ([PubMed, Kumar & Epley 2018](https://pubmed.ncbi.nlm.nih.gov/29949445/)).
- Compliment givers make the same mistake ([Cornell](https://evidencebasedliving.human.cornell.edu/2021/10/07/the-psychology-of-compliments-a-nice-word-goes-a-long-way)).
- After conversations, people systematically underestimate how much the other person liked them, especially shy people. This is the "liking gap" ([PubMed, Boothby et al. 2018](https://pubmed.ncbi.nlm.nih.gov/30183512/)).

The warning is surprise amplification: an intense declaration that arrives unexpectedly magnifies discomfort as readily as delight ([Mellers et al.](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2012-surprise-a-belief-or-an-emotion_3.pdf)). So the calibration is **sincere, not intense**.

Therapist-recommended phrasings show the register: "I really like spending time with you", "I have fun when I'm with you", "My favorite thing about you is…", "I'd love to get to know you even better". Confessions don't need to be dramatic, and "less is more" ([Parade via AOL](https://www.aol.com/17-best-phrases-according-relationship-211000856.html)). Lifestyle sources quoting therapists add that people need space to process and should be given an explicit, respectful out ([Elite Daily](https://elitedaily.com/p/if-youre-nervous-to-tell-your-crush-you-like-them-remember-these-5-tips-19210562); [Planned Parenthood](https://plannedparenthood.org/teens/relationships/relationships-101)).

Writing rules for the letter and on-screen copy *(inference from the above)*:

- **Open with the birthday and a specific memory or quality, not the feelings.** Prefer specific to grand: "the way you laughed at…" over "you're my everything". Avoid soulmate, forever and destiny language.
- **Offer the out once and warmly.** For example: "You don't owe me any reply to this. I just wanted you to have something made for your day." Saying it twice reads as anxiety.
- **Make no demands.** No countdowns, no "tell me how you feel", and no effort used as leverage.
- **Use a little self-aware humour** (about turning a birthday card into a website) in the ink chapter or the garden, never in the letter's sincere core.
- **Keep the ten wishes about the recipient:** their health, goals and adventures. At most one can be a light, ignorable invitation such as "coffee sometime, if you'd like". Experiential gifts build closeness through the emotion felt while enjoying them ([Wharton Knowledge](https://knowledge.wharton.upenn.edu/article/the-science-of-gifting-how-to-pick-a-better-present/)).

Response and consent mechanics follow the same logic. Gottman's research treats any small reach for attention or affection as a "bid", and ignoring a bid can hurt more than rejecting it ([Gottman Institute](https://www.gottman.com/blog/turn-toward-instead-of-away/)). On the final card, offer *(inference)*:

- a one-tap reaction;
- an optional short note;
- "or just text me, or don't, it's all okay".

Avoid yes/no choices, read receipts and follow-up nags. If a note field is built, validate and length-limit the input, send it only to a private destination, use no third-party analytics, and tell the recipient who will read it.

On photos, Australia's eSafety Commissioner advises asking before sharing someone's photo and respecting a no, because "once you make a post or share something online, you can lose control of the content" ([eSafety](https://www.esafety.gov.au/young-people/consent-sharing-photos)). Use photos the recipient already shared or that were taken together, and strip EXIF and location data. Add one discreet line at the end, such as "If you'd rather any photo not be here, tell me and it's gone" *(inference)*. Privacy law that might apply, such as India's DPDP Act, was not researched.

## Private delivery: a link, a neutral preview, and a real gate if needed

| Host (free tier) | HTTPS subdomain | Real per-person access gate on free | Notes |
|---|---|---|---|
| Cloudflare Pages + Access | Yes | **Yes:** one-time email PIN, single-use, expires in 10 minutes ([Cloudflare docs](https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/)) | The free Access plan covers up to 50 users, according to a 2020 Cloudflare post and secondary sources ([Cloudflare blog](https://blog.cloudflare.com/teams-plans)). Old per-deployment preview URLs persist until deleted ([blog, 2026](https://israynotarray.com/en/misc/2026/05/13/cloudflare-pages-preview-urls-stay-forever-lock-with-access/)). |
| Netlify | Yes | No: password protection is not on the Free or Personal plans ([Netlify docs](https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/)) | The 300-credit free plan is ample for 8 MB. Drop sites are deleted within an hour unless claimed ([Netlify Drop](https://docs.netlify.com/start/get-started-with-drop/)). |
| Vercel | Yes | No: password protection is "not available on Hobby" ([Vercel docs](https://vercel.com/docs/deployment-protection)) | Vercel Authentication would require the recipient to have a Vercel account. |
| GitHub Pages | Yes | No: private Pages requires Enterprise Cloud ([GitHub docs](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites)) | Logs visitor IP addresses ([GitHub docs](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)). |

The simplest workable path *(inference)* is Netlify or Cloudflare drag-and-drop, claimed with a free account, on an unguessable URL with `<meta name="robots" content="noindex, nofollow">`. Don't block the page in robots.txt, or crawlers can't see the noindex ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/block-indexing); not re-verified). A client-side passphrase screen is cosmetic only, because the images remain fetchable by URL. Real gating means Cloudflare Access or encrypted assets.

Link previews deserve deliberate design. WhatsApp, iMessage and Signal build previews **on the sender's device**, while Instagram and Facebook Messenger fetch on Meta's servers and download whole images ([Mysk, 2020](https://www.mysk.blog/2020/10/25/link-previews/)). Whatever `og:image` is set will show in the chat thread and possibly in notification previews. So use a **neutral image** (a flower or card graphic, not the recipient's face) and a title without names, and send the link via WhatsApp, iMessage or Signal *(inference)*. WhatsApp needs non-empty `og:title`, `og:description` and `og:url` within the first **300 KB** of HTML, and an absolute-URL `og:image` at least 300 px wide and under 600 KB ([WhatsApp docs](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)). Community reports say images over about 300 KB get dropped, so aim for a ~1200×630 JPEG of 100–250 KB ([Branch](https://help.branch.io/faq/docs/why-are-some-quick-link-thumbnails-not-shown-in-whatsapp)).

For payload, AVIF is supported on iOS Safari 16+ and Chrome Android, about **96.7%** of global usage ([caniuse](https://caniuse.com/avif)). Serve AVIF with the existing WebP as fallback in `<picture>`. Put `fetchpriority="high"` on the cover image, which web.dev reports cut Google Flights' LCP from 2.6 s to 1.9 s ([web.dev](https://web.dev/articles/fetch-priority)). Lazy-load everything below the fold. Further targets *(inference)*:

- srcset widths of 480/800/1200 px.
- Music at 96–128 kbps (about 3 MB for a 3–4 minute track) with `preload="metadata"`.
- A first screen under ~1 MB.
- Every asset on one origin.

For keepsake value, add a manifest and `apple-touch-icon` so "Add to Home Screen" gets a proper icon. A service worker that precaches the site is optional. Safari evicts script-writable storage, including service-worker caches, after **7 days without a visit**, but Home Screen apps are exempt ([MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios)). Real permanence comes from keeping the URL alive after the birthday and offering a downloadable letter and portrait *(inference)*.

## Prioritised recommendations mapped to the site

| Priority | Feature | Change | Basis |
|---|---|---|---|
| **Do first** | Delivery | Host on HTTPS (Cloudflare Pages or claimed Netlify); stop sending local files. | Sourced ([Apple Community](https://discussions.apple.com/thread/256102223), [SitePoint](https://www.sitepoint.com/community/t/simple-html-page-with-jpgs-will-no-longer-load-on-android-from-local-storage-previously-loaded-fine/488728)) |
| Do first | Link preview and privacy | Neutral `og:image` (100–250 KB), no names in the title, `noindex`, unguessable URL, EXIF stripped; send via WhatsApp, iMessage or Signal. | Sourced plus inference |
| Do first | "Open your gift" audio | Synchronous `audio.play()` in the click handler; `HTMLAudioElement`; `audioSession.type="playback"`; catch rejection; pause on hide. | Sourced ([Chrome](https://developer.chrome.com/blog/autoplay), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Audio_Session_API)) |
| Do first | Bottom story controls | Mute built on `muted`, not `volume`; safe-area padding; 44 px targets; test on iOS 26 and in-app browsers. | Sourced (bug reports) plus inference |
| Do first | Cover, river, rain, shatter | `svh` sizing; cap DPR at ~1.5; handle context loss with a static fallback; one live WebGL context; stop loops off-screen. | Sourced ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)) plus inference |
| Do first | Whole site | Reduced-motion path (cross-fades, still rain, no confetti); no flashes above 3 per second. | Sourced ([web.dev](https://web.dev/articles/prefers-reduced-motion), [W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)) |
| Do first | Letter and copy | Birthday first; specific, not grand; one warm out; wishes about the recipient; letter text ≥16 px and never scroll-scrubbed. | Inference from sourced research |
| Do first | Testing | Real iPhone (silent switch on and off, Low Power Mode), Android Chrome, WhatsApp and Instagram in-app browsers. | Inference |
| **Do next** | Garden of wishes | Use `<button>`s with ≥44 px hit areas; "4 of 10" progress; never block on all ten; the completed heart leads to the envelope; `<dialog>` for the floating letter. | Sourced plus inference |
| Do next | Letter climax | Duck the music, remove competing motion, hold a beat before the envelope opens; one-line craft caption under the portraits. | Inference ([NN/g](https://www.nngroup.com/articles/peak-end-rule/), [Zhang & Epley](https://pubmed.ncbi.nlm.nih.gov/22774790/)) |
| Do next | Finale | Dim and pause before the burst; staggered beats with one focal point; ≤2 loud effects per 300 ms; canvas-confetti with gravity 0.6–0.8; settle into calm. | Sourced timing plus inference |
| Do next | New ending card | Replay, "read the letter again", downloadable letter and portrait, optional one-tap reaction or note, photo-removal line. | Inference ([APS](https://www.psychologicalscience.org/news/releases/good-gift-givers-think-beyond-the-big-reveal.html), [eSafety](https://www.esafety.gov.au/young-people/consent-sharing-photos)) |
| Do next | Cake candles | Noise-driven flicker, an anticipation lean, sprite smoke, candles staggered 250–400 ms. | Inference |
| Do next | Assets | AVIF with WebP fallback, srcset, `fetchpriority` on the cover, lazy-load the rest, 96–128 kbps music, first screen <1 MB. | Sourced ([caniuse](https://caniuse.com/avif), [web.dev](https://web.dev/articles/fetch-priority)) plus inference |
| **Nice to have** | Cake candles | Opt-in "blow into your mic" with calibrated RMS and duration gate; tap stays primary; tracks stopped afterwards. | Sourced API ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)); thresholds are inference |
| Nice to have | Access | Cloudflare Access email PIN gate. | Sourced |
| Nice to have | Keepsake | Manifest, `apple-touch-icon`, cache-first service worker, "Add to Home Screen to keep this" hint. | Sourced ([MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios)) plus inference |
| Nice to have | Scroll chapters | Replace JS scroll reveals with CSS `view()` timelines behind `@supports`. | Sourced ([NRK](https://developer.chrome.com/blog/nrk-casestudy?hl=en)) |
| Nice to have | Cover and envelope | Press-and-hold with a progress ring. | Inference from [Love Lost](https://www.awwwards.com/sites/love-lost) |
| Nice to have | Red thread | Run it through every chapter; a Verlet "pluck" on tap. | Inference |
| Nice to have | Garden reward | A secret palette shift or hidden line after all ten wishes are found. | Inference from [Shaky Love](https://www.awwwards.com/sites/shaky-love) |
| Nice to have | Finale | SFX ducking; a candle as a letterform in the title. | Sourced API ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime)); design is inference |
| Nice to have | Haptics | Android `vibrate(15)` on opens; optional iOS switch hack. | Sourced ([Safari 18 notes](https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes)) |
| Nice to have | Controls | "Calm mode" toggle; chapter index and skip on revisits. | Inference |

**Uncertainties.** These remain open:

- How iOS 26 handles `<audio>` with the silent switch.
- Microphone thresholds and `getUserMedia` behaviour in iOS Home Screen mode.
- The fix status of the Liquid Glass toolbar bugs.
- Cloudflare Access's current free seat count.

All of these need real-device verification. AI-generated technical recommendations should also be reviewed before use.

## Conclusion

The research shifts the question from "what more can this site do?" to "what could make the recipient's one viewing go wrong, and what will they keep afterwards?" The most valuable remaining work is mostly invisible: a hosted link that opens instantly, sound that starts on the first tap, controls that stay put, shaders that never stutter, and a reduced-motion path that keeps everything reachable. Each of these removes a potential negative peak, and negative peaks weigh as much in memory as the effects themselves.

The emotional work is about restraint and what lasts. Make the letter the peak and let the cake be a celebration of the recipient's day. End on a quiet card that offers a keepsake and an easy, optional way to respond. Sincere, specific words to a crush are likely to be received more warmly than the sender fears. Leaving the recipient free to respond any way they like, or not at all, is what lets that warmth come through.
