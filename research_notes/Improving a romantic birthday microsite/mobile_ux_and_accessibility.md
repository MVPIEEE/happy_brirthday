# Mobile-first UX, technical pitfalls and accessibility for scroll-driven, animation-heavy storytelling pages on phones (iOS Safari / Android Chrome), 2025-2026

Scope note: research done December 2026 with a limited tool budget (about 16 calls). Sources marked **[fetched]** were read in full this session. Sources marked **[search-snippet]** were seen only in search-result summaries. Sources marked **[not re-verified]** are canonical documentation URLs cited from prior knowledge that were not opened this session; the report writer should treat those claims as lower confidence. Most iOS 26-era evidence comes from WebKit Bugzilla and Apple Developer Forums reports, not official guidance, so it describes symptoms rather than confirmed, current behaviour.

## Audio: autoplay policies, gesture call stack, HTMLAudio vs Web Audio on iOS, mute UX

### Takeaway
Both iOS Safari and Android Chrome block sound until the user interacts. Call `audio.play()` synchronously inside the tap/click handler (no `await` or `setTimeout` before it), and handle the rejected promise. On iOS, the ring/silent switch can silence audio depending on the audio-session category. `navigator.audioSession.type = "playback"` (Safari-only) is the lever for that. iOS `volume` cannot be set from JS, so build the mute control on `muted` / `pause()`, not on `volume`.

### Cited Findings
- **Chrome policy:** muted autoplay is always allowed. Autoplay with sound is allowed only if the user has interacted with the domain (click/tap), the desktop Media Engagement Index threshold has been crossed, or (on mobile) the site was added to the home screen. Chrome recommends `click` as the activation event because event definitions differ across browsers. The policy launched for media elements in Chrome 66 (April 2018) and was extended to Web Audio in Chrome 71. — [Chrome for Developers: Autoplay policy](https://developer.chrome.com/blog/autoplay) [fetched]
- **Chrome Web Audio:** an `AudioContext` created before a user gesture starts in the `"suspended"` state. Call `resume()` (or `start()` on a node) after a gesture, and check `AudioContext.state`. — [Chrome for Developers](https://developer.chrome.com/blog/autoplay) [fetched]
- **Chrome best practice:** never assume playback started. Check the promise returned by `play()`, and on rejection show a Play button. Don't show a pause button unless playback is actually happening. — [Chrome for Developers](https://developer.chrome.com/blog/autoplay) [fetched]
- **WebKit gesture rule:** a gesture counts only if `play()` is a *direct result* of a `touchend`, `click`, `doubleclick` or `keydown` handler. Calling `play()` from a `canplaythrough` listener does not count. `play()` returns a Promise that rejects when the conditions aren't met. Unmuting without a gesture pauses playback. This is the 2016 iOS 10 policy post. It is old, but its core gesture model is still the one other sources describe. — [WebKit blog: New video policies for iOS (2016)](https://webkit.org/blog/6784/new-video-policies-for-ios/) [fetched]
- **Ongoing iOS gesture gating:** a vendor doc says iOS Safari allows audio playback only when directly triggered by user interaction, and that autoplay restrictions are not lifted after the user interacts. Each new audible element or source may need its own gesture. — [Agora docs: Browser autoplay](https://docs.agora.io/en/realtime-media/rtc/build/optimize-and-operate/autoplay) [search-snippet; secondary]
- **Audio Session API:** `navigator.audioSession.type` accepts `"auto"` (default), `"playback"`, `"transient"`, `"transient-solo"`, `"ambient"` and `"play-and-record"`. Under `"auto"`, an `AudioContext` alone resolves to `"ambient"` and an `HTMLMediaElement` resolves to `"playback"`. The session has `state` (`active` / `interrupted` / `inactive`) and a `statechange` event, which you can use to pause and resume around phone calls and other interruptions. MDN marks the API "Limited availability" and experimental. — [MDN: Audio Session API](https://developer.mozilla.org/en-US/docs/Web/API/Audio_Session_API) [fetched]
- **Implementation status:** Safari (16.4+) is reported to be the only implementer, and the spec is still an Editor's Draft as of November 2025. — [blog: web-audio-ios-unmute](https://portfolio-2024-b6r.pages.dev/blog/web-audio-ios-unmute) and [gist](https://gist.github.com/silvb/5a7504828b4e84afec867d9c7bbe1568) [search-snippet; secondary]
- **Silent switch fix:** in a WebKit bug thread about Web Audio being muted by the silent switch, a WebKit engineer suggested `type = "playback"`, and the reporter confirmed it helps. The same thread says background behaviour still needed work. — [WebKit bug 251532](https://bugs.webkit.org/show_bug.cgi?id=251532) [search-snippet]
- **Element vs Web Audio inconsistency:** WebKit acknowledges that how audio is handled under the silent switch is inconsistent between audio/video elements and the Web Audio API. — [WebKit bug 252746](https://bugs.webkit.org/show_bug.cgi?id=252746) [search-snippet]
- **HTMLAudioElement and the switch on iOS 18:** a WebKit bug comment reports that on iOS 18 an HTMLAudioElement is heard with the silent switch off and not heard with it on, when the session type was set to `transient` / `transient-solo`. Setting a transient type can therefore make element audio respect the switch. — [WebKit bug 264473](https://bugs.webkit.org/show_bug.cgi?id=264473) [search-snippet]
- **Library observation:** the `unmute-ios-audio` library notes that HTML5 `<audio>` plays with the mute switch on but Web Audio does not, and that a user activation (click/touchstart) is still required. The older workaround is to play a silent looping HTML audio element so that Web Audio rides on the "playback" category. — [feross/unmute-ios-audio](https://www.github.com/feross/unmute-ios-audio) [search-snippet]
- **Backgrounding:** one report says that since iOS 17, setting the type to `"playback"` keeps audio from being suspended in the background. Another report says an `AudioContext` was still suspended in the background with `playback` set. The evidence conflicts. — [WebKit bug 237322](https://auto-bugs.webkit.org/show_bug.cgi?id=237322); contradicted by [WebKit bug 261554](https://bugs.webkit.org/show_bug.cgi?id=261554) [search-snippet]
- **iOS 26 regressions:** there are bug reports of Web Audio being silent in iOS 26 home-screen web apps (PWAs), with one saying the regular audio element also appeared broken there. These are user and beta reports, not confirmed current behaviour. — [WebKit bug 291892](https://bugs.webkit.org/show_bug.cgi?id=291892) [search-snippet]
- **iOS volume is read-only:** on iOS the audio level is always under the user's physical control. The `volume` property cannot be set in JavaScript, and reading it always returns 1. — [Apple Safari HTML5 Audio and Video Guide: iOS-Specific Considerations](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/Device-SpecificConsiderations/Device-SpecificConsiderations.html) [not re-verified; archived/legacy Apple doc, so check it still holds on iOS 26]

### Inferences
- **Recommended start pattern** (vanilla JS): show a full-screen "Tap to begin (with sound)" overlay as a real `<button>`. In its `click` handler, do these steps synchronously:
  1. If supported, set `navigator.audioSession.type = 'playback'`, guarded by `'audioSession' in navigator`.
  2. Call `const p = audio.play();` before any `await`, `fetch` or `setTimeout`.
  3. Attach `.catch()` to `p` to show an "audio blocked, tap to retry" state.
  4. Then dismiss the overlay and start the story.
  Preload the file (`preload="auto"`, small AAC/MP3) before the tap so `play()` doesn't wait on the network after the gesture.
- **Use HTMLAudioElement for the background music,** not Web Audio. Under `auto` it maps to the `playback` category, which is the one least likely to be killed by the silent switch. Web Audio defaults to `ambient`, which is the most likely to be muted. If Web Audio is used for SFX (e.g. a gift-box "pop"), create and `resume()` the `AudioContext` in the same first-tap handler.
- **Mute control:** toggle `audio.muted` or `pause()` / `play()`, never `volume`, because `volume` is a no-op on iOS. For fades, Web Audio `GainNode` is the only route on iOS, with the trade-off above. A pragmatic option is to skip fades on iOS, or accept abrupt pause/resume.
- **Mute button design:** use a persistent `<button aria-pressed="true|false" aria-label="Music">` in the fixed bottom controls, with clear icon state (speaker / speaker-slash). Give a visual hint that the phone's silent switch may be on, e.g. "No sound? Check your silent switch." iOS gives web pages no API to detect the silent switch.
- **Tab switching:** listen for `visibilitychange`. Pause when `document.hidden` and resume only if the user hadn't muted. Also handle `navigator.audioSession` `statechange` for phone-call interruptions on Safari. Any resume may need a fresh gesture on iOS, so keep the play button visible as a fallback.

### Gaps
- No primary Apple or WebKit statement was found confirming, for iOS 26, how `<audio>` with `audioSession.type = 'auto'` vs `'playback'` behaves with the silent switch. Test on a real device with the switch in both positions.
- No authoritative source was found on Low Power Mode's effect on web audio specifically. Low Power Mode is widely reported to throttle rAF to 30 fps in Safari (see Performance section), but nothing was found on audio.
- Whether the `volume` read-only rule still holds in iOS 17–26 was not re-verified.

## Viewport: 100vh vs svh/lvh/dvh, iOS toolbar resizing, safe areas, sticky/fixed quirks, horizontal overflow

### Takeaway
Use `100svh` for "fits on first paint" hero sections and `100lvh`/`100vh` for backgrounds that may extend under toolbars. Use `dvh` sparingly, because it changes while scrolling and causes re-layout. iOS 26 Safari's Liquid Glass floating bottom toolbar introduced a cluster of fixed/sticky-bottom bugs, some fixed in 26.1, so fixed bottom controls need `env(safe-area-inset-bottom)` padding and real-device testing. Prevent horizontal overflow with `overflow-x: clip` rather than `hidden`, because `clip` doesn't break `position: sticky`.

### Cited Findings
- **Unit meanings:** `svh` is the viewport height with browser UI expanded, `lvh` is the height with UI retracted, and `dvh` tracks the current state. Safari's plain `vh` behaves like `lvh`. Support: Chrome 108 and Safari 15.4. — [web.dev: The large, small, and dynamic viewport units](https://web.dev/blog/viewport-units) [search-snippet]; [caniuse: viewport-unit-variants](https://caniuse.com/viewport-unit-variants) [search-snippet]; [Ahmad Shadeed: New viewport units](https://ishadeed.com/article/new-viewport-units/) [search-snippet]
- **Known WebKit bugs:**
  - Mobile Safari not distinguishing `svh` from `dvh`. — [WebKit bug 261185](https://bugs.webkit.org/show_bug.cgi?id=261185)
  - `vh`/`lvh` unreliable in SFSafariViewController, which is what in-app browsers use. — [WebKit bug 255708](https://bugs.webkit.org/show_bug.cgi?id=255708)
  - `svh`/`lvh` incorrect in third-party iOS browsers after iOS 18 while Safari itself is fine. — [WebKit bug 279998](https://bugs.webkit.org/show_bug.cgi?id=279998)

  All three are [search-snippet]; their resolution status is unknown.
- **iOS 26 Safari fixed/sticky bugs (Liquid Glass toolbar):**
  - `position: fixed` and sticky content below the bottom browser controls is not rendered. — [Apple Dev Forums 800798](https://developer.apple.com/forums/thread/800798)
  - A `bottom: 0` sticky element stops following the viewport when the toolbar hides on scroll. — [Apple Dev Forums 801028](https://developer.apple.com/forums/thread/801028)
  - `visualViewport.offsetTop` is not reset after the keyboard closes, which misplaces fixed elements. — [Apple Dev Forums 800125](https://developer.apple.com/forums/thread/800125)
  - Safari 26.1 notes a fix for a bottom gap with viewport-sized fixed containers, and a developer reports the sticky-bottom issue fixed in the 26.1 beta. — [Apple Dev Forums 799216](https://developer.apple.com/forums/thread/799216); [WebKit bug 297779](https://bugs.webkit.org/show_bug.cgi?id=297779)

  All [search-snippet].
- **Safe-area behaviour under the floating toolbar is unclear:** developers found that `env(safe-area-inset-bottom)` doesn't reflect the toolbar area the way it does on Chrome Android, and asked Apple for documentation. One WebKit bug proposes making the inset equal the address-bar height with `viewport-fit=cover`. That is a proposal, not shipped behaviour. — [Liquid Glass spike demo](https://stevenocchipinti.github.io/liquid-glass-spike); [Apple Dev Forums 801694](https://developer.apple.com/forums/thread/801694); [WebKit bug 300965](https://bugs.webkit.org/show_bug.cgi?id=300965) [search-snippet]
- **`overflow: hidden` vs `clip` and sticky:** `overflow: hidden` on an ancestor creates a scroll container, which breaks `position: sticky` for descendants. `overflow-x: clip` clips without creating a scroll container, so sticky keeps working. — [Ben Frain: You can use position: sticky and overflow together](https://benfrain.com/?p=4829); [Go Make Things](https://gomakethings.com/the-overflow-hidden-property-and-sticky-headers/); Tab Atkins in [CSSWG #865 discussion (2020)](https://lists.w3.org/Archives/Public/public-css-archive/2020Apr/0768.html) [search-snippet]
- **WebKit caveat:** a WebKit bug reports `position: sticky` elements jittering 1–2 px inside an `overflow-x: clip` container. — [WebKit bug 247130](https://auto-bugs.webkit.org/show_bug.cgi?id=247130) [search-snippet; current status unknown]
- **Single-axis pattern:** Chrome's single-axis scroll containers post recommends pairing a horizontal scroller with `overflow-y: clip`. — [Chrome for Developers: Single-axis scroll containers](https://developer.chrome.com/blog/single-axis-scroll-containers-ready-for-testing) [search-snippet]

### Inferences
- **Recommended CSS baseline:**
  - `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. Don't use `maximum-scale=1` or `user-scalable=no`, because they block zoom (an accessibility issue).
  - `html, body { overflow-x: clip; }`, with an `@supports not (overflow: clip)` fallback to `hidden` on `body` only.
  - Hero sections: `min-height: 100vh; min-height: 100svh;` (cascade fallback).
  - Fixed bottom controls: `position: fixed; bottom: 0; padding-bottom: max(12px, env(safe-area-inset-bottom));` plus `left/right` insets.
- **Don't size scroll-linked "pinned" scenes in `dvh`.** On iOS the toolbar collapse would resize them mid-scroll and shift scroll-timeline ranges, causing jumps. Use `svh`/`lvh` (static).
- **Root-cause overflow instead of masking it.** Common culprits are `100vw` widths (which include the scrollbar on desktop), off-screen translated decorations (petals, hearts), and wide SVGs without `max-width: 100%`. A debug snippet like `* { outline: 1px solid red }` or a JS scan for `el.getBoundingClientRect().right > innerWidth` finds them.
- **Test the fixed bottom bar on real iOS 26 hardware** in both compact (default floating) and "Bottom"/"Top" tab-bar settings. Also test inside in-app browsers (Instagram/WhatsApp webviews), since romantic links are often opened from chat apps.

### Gaps
- No official Apple/WebKit guidance was found (as of this research) on the correct CSS pattern for fixed bottom controls under the iOS 26 floating toolbar. The evidence is community bug reports only.
- The current fix status of WebKit bugs 261185, 279998 and 247130 was not verified.

## Performance: scroll jank, scroll-driven animations support, IntersectionObserver

### Takeaway
CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`) shipped in Safari 26.0 (September 2025) and have been in Chrome since 115. Firefox still has them only behind a flag, so use them with `@supports (animation-timeline: view())` and a JS/IntersectionObserver fallback. Animate only `transform`/`opacity`, use passive listeners plus rAF-batched reads/writes, and pause canvas/WebGL loops when off-screen or the tab is hidden.

### Cited Findings
- **Safari 26.0 support:** the release notes list "Added support for Scroll-driven Animations" (released September 15, 2025). MDN BCD lists Safari `scroll-timeline` as `version_added: "26"`. — [WebKit Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); [Safari 26 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes); [MDN BCD mirror](https://chromium.googlesource.com/external/github.com/mdn/browser-compat-data/+/HEAD/css/properties/scroll-timeline.json) [search-snippet]
- **Ordering gotcha:** the WebKit guide notes that `animation-timeline` must be declared *after* the `animation` shorthand, because the shorthand resets it. — [WebKit: A guide to Scroll-driven Animations with just CSS](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/) [search-snippet]
- **Version conflict:** a WWDC25 transcript says "Safari 19", which conflicts with the Safari 26 release notes and is likely a transcript error, since Apple renumbered to 26. — [WWDC25 session 233](https://developer.apple.com/videos/play/wwdc2025/233/) [search-snippet]
- **Other browsers:** Chrome has supported scroll-driven animations since 115. Firefox has them only behind a flag as of early 2026, and the guide recommends `@supports` progressive enhancement. — [camoa dev guide (third-party, early 2026)](https://camoa.github.io/dev-guides/css/modern-css/scroll-driven-animations) [search-snippet; secondary]
- **Old acceleration comment:** a 2021 WebKit bug comment said scroll-driven animations had no acceleration support in Safari. It predates the shipping implementation, so its relevance is unknown. — [WebKit bug 222295](https://www2.webkit.org/show_bug.cgi?id=222295) [search-snippet; likely outdated]
- **Main-thread blocking calls:** in WebGL, `getError()`, `get*Parameter()`, `checkFramebufferStatus()`, `readPixels()` and `getBufferSubData()` force a flush or round-trip and can "cause the entire page to jank". Avoid them in per-frame code. — [MDN: WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **Passive listeners:** `{ passive: true }` on `touchstart`/`touchmove`/`wheel` tells the browser the listener won't call `preventDefault()`, so scrolling isn't blocked waiting on JS. Chrome treats document-level touch listeners as passive by default. — [MDN: addEventListener, passive option](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#passive) [not re-verified]
- **IntersectionObserver** reports visibility asynchronously off the scroll path. It is the recommended alternative to scroll-handler-based visibility checks. — [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) [not re-verified]
- **`content-visibility: auto`** skips rendering work for off-screen subtrees. It became Baseline (newly available) in 2024 once Safari 18 shipped it, and should be paired with `contain-intrinsic-size` to avoid scrollbar jumps. — [web.dev: content-visibility](https://web.dev/articles/content-visibility) [not re-verified]

### Inferences
- **Scroll-linked effects:**
  - Primary path: `@supports (animation-timeline: view()) { .reveal { animation: fade-up linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; } }`. Remember the ordering rule above.
  - Fallback: an IntersectionObserver that toggles a class (`.is-visible`) driving a CSS transition. Avoid per-frame scroll handlers.
  - If a continuous progress value is truly needed in JS: register one passive `scroll` listener that only sets a flag, then do one rAF that reads `scrollY` and layout once (all reads), then writes `transform`/`style.setProperty('--p', …)` (all writes).
- **Compositor-only properties:** animate `transform` and `opacity` only. Avoid animating `top/left/width/height`, `box-shadow`, `filter: blur()` (expensive on mobile GPUs) and `background-position`. Don't blanket-apply `will-change`. Add it just before an animation and remove it after, because each promoted layer costs GPU memory. This is a widely documented recommendation, but it was not re-verified this session.
- **Off-screen work:** for the WebGL rain and any Canvas 2D loops, run rAF only while the canvas intersects the viewport (IntersectionObserver) and `!document.hidden` (`visibilitychange`). Stopping the loop entirely is better for battery than drawing nothing each frame.
- **Low Power Mode on iOS** is widely reported to cap rAF at 30 fps. Make animation time-based (use the rAF timestamp delta), not frame-count based, so motion speed stays correct. Not verified this session.

### Gaps
- Firefox Android's exact status for scroll-driven animations at the end of 2026 was not verified from a primary source. The only source is a third-party "behind a flag, early 2026" note.
- No primary data was found on Safari 26's scroll-driven animation performance (compositor vs main thread) on older iPhones.
- No primary source was fetched confirming the iOS Low Power Mode 30 fps rAF cap.

## WebGL on phones: memory, context loss, texture limits, DPR capping, thermal, low-end detection, reduced-motion/data

### Takeaway
Design the rain-on-glass shader for a capped back buffer (DPR ≤ 1.5–2, or render below full resolution and upscale via CSS). Keep textures at or below 4096², or query `MAX_TEXTURE_SIZE`. Always handle `webglcontextlost`/`webglcontextrestored`. Use `mediump` fallbacks in fragment shaders. `navigator.deviceMemory` isn't available on Safari and `prefers-reduced-data` isn't shipped anywhere, so low-end detection must be heuristic plus runtime frame-time measurement, with a static image fallback.

### Cited Findings
- **Context loss:** "Handle `webglcontextlost` events, which can be emitted when the GPU runs out of memory, among other reasons." The only errors a well-formed page generates are `OUT_OF_MEMORY` and `CONTEXT_LOST_WEBGL`. You can release contexts eagerly with `WEBGL_lose_context`, but you don't need an unload handler for that. — [MDN: WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **Universal minimum limits:** "effectively all systems" support `MAX_TEXTURE_SIZE` 4096, `MAX_RENDERBUFFER_SIZE` 4096, `MAX_VIEWPORT_DIMS` [4096, 4096], `MAX_TEXTURE_IMAGE_UNITS` 8, `MAX_VARYING_VECTORS` 8 and `MAX_FRAGMENT_UNIFORM_VECTORS` 64. "Your desktop may support 16k textures but lower-end systems may not." — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **No VRAM query exists** ("such queries are not portable"). Estimate your own usage and offer quality settings. Mipmaps add about 33% overhead. Request a stencil buffer only if you use it. Delete GPU objects eagerly rather than relying on GC. Compressed textures (ETC/ASTC/PVRTC, or Basis Universal) are "precious on mobile". — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **Canvas sizing:** the recommended approach is `ResizeObserver` with `box: 'device-pixel-content-box'`, falling back to `content-box` × DPR. Resize inside the rAF before drawing, because resizing clears the canvas. Reducing `canvas.width/height` while keeping the CSS size constant is the "easy" speed/quality trade-off. — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **Precision:** unconditional `highp` in fragment shaders "will prevent your content from working on some older mobile hardware". Use the `#ifdef GL_FRAGMENT_PRECISION_HIGH` pattern. On iOS, float textures need `highp sampler2D` or samples come back `lowp`. — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **Mobile tiled GPUs:**
  - `invalidateFramebuffer` helps on tiled-rendering GPUs.
  - Prefer RGBA8 over RGB8, which is "surprisingly slow".
  - Batch draw calls and use texture atlases.
  - Move per-fragment work to vertex shaders where acceptable.
  - Don't assume you can render into float textures.

  — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) [fetched]
- **`navigator.deviceMemory`:** supported in Chrome 65+ and Edge 79+. *Not* supported in Safari, including iOS, through 26.x, or in Firefox. HTTPS only. Values are coarse buckets (0.25, 0.5, 1, 2, 4, 8). — [caniuse: deviceMemory](https://caniuse.com/mdn-api_navigator_devicememory); [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/device-memory) [search-snippet]
- **`prefers-reduced-data`:** MDN marks it limited availability, and its syntax note says no browser currently ships it. Some compat mirrors claim Chrome 85 / Firefox 71, which conflicts and is likely flag-only. The Firefox bug has been open since 2020. A CSSWG privacy-concerns thread was active in October 2025. The `Save-Data` header is the shipping alternative, but it is server-side only and of little use to a static site. — [MDN: prefers-reduced-data](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-data); [CSSWG #10076](https://lists.w3.org/Archives/Public/public-css-archive/2025Oct/0559.html); [Mozilla bug 1681925](https://bugzilla.mozilla.org/show_bug.cgi?id=1681925) [search-snippet]

### Inferences
- **DPR cap:** `const dpr = Math.min(window.devicePixelRatio || 1, 1.5);` for the rain shader. Refraction blur doesn't need retina resolution. iPhones report a DPR of 3, so an uncapped full-screen fragment shader shades about 9× the pixels of DPR 1, which is a major heat and battery cost. Consider rendering at 0.5–0.75 scale and letting CSS upscale.
- **Context loss handling:**
  - `canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stopLoop(); showStaticFallback(); })`. The `preventDefault()` call is required to allow restoration.
  - On `webglcontextrestored`, re-create all shaders, buffers and textures, then restart.
  - iOS Safari is known to drop WebGL contexts when the tab is backgrounded or memory is tight, so assume it will happen.
- **Adaptive quality instead of device sniffing:**
  - Measure frame time over the first ~60 frames. If the median exceeds ~20 ms, drop the resolution scale or number of drops. If it is still slow, fall back to a static rain image or a CSS-only effect.
  - Use `navigator.hardwareConcurrency <= 4` and (where present) `navigator.deviceMemory <= 4` as hints only.
- **Static fallback:** feed the WebGL init and the fallback from `matchMedia('(prefers-reduced-motion: reduce)')`. Under reduced motion, render a single still frame of the rain-on-glass, or a pre-rendered image, rather than running the loop.
- **Thermal throttling:** cap the animation at 30 fps for ambient effects (skip alternate rAF ticks), and stop entirely when the canvas is off-screen. A romantic page is often read slowly, with the phone sitting on one scene for minutes, so idle cost matters more than peak.
- **Texture budget:** keep the background photo used for refraction at or below 2048 px on the longest side. That is well within the 4096 floor, with mipmaps off if not minified.

### Gaps
- No primary source was found on concrete per-tab WebGL memory limits on iOS Safari 26, or on how aggressively it drops contexts on backgrounding. This is folklore-level knowledge, not documented.
- Whether Safari clamps `navigator.hardwareConcurrency` (fingerprinting mitigation) was not verified.
- No authoritative source was found on detecting thermal state from the web. No standard API exists, and the Compute Pressure API is Chromium-only (not verified this session).

## Haptics: Vibration API support and alternatives

### Takeaway
Android Chrome supports `navigator.vibrate()` (it needs a user activation). iOS Safari has never implemented it, and WebKit opposes it. The only iOS route is the Safari 18+ haptic on `<input type="checkbox" switch>`, which is a hack that can be triggered by programmatically clicking its label. Treat haptics as optional progressive enhancement and never rely on them.

### Cited Findings
- **Safari 18 release notes:** "Added haptic feedback for `<input type=checkbox switch>` on iOS." Some third-party sources claim 17.4, which conflicts with the release notes. — [Safari 18 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes) [search-snippet]
- **iOS has no `navigator.vibrate()`:** iOS Safari has never implemented it, and WebKit's standards position is described as opposed. Programmatically clicking the switch's `<label>` emits the haptic, which is how community libraries do it. One source warns this "is a hack and may stop working in the future". — [Ionic issue #29942](https://github.com/ionic-team/ionic-framework/issues/29942); [il.ly blog: Web Vibration API](https://il.ly/blog/vibrate-mobile-phone-web-vibration-api); [ios-haptics README](https://unpkg.com/ios-haptics@3.1.1/README.md) [search-snippet; secondary]
- **Version-limited polyfill:** an unofficial polyfill claims to work without user interaction only on iOS 18 to 18.3, which implies later versions tightened it. — [ios-vibrator-pro-max](https://awesome.ecosyste.ms/projects/github.com%2Fsamdenty%2Fios-vibrator-pro-max) [search-snippet; unverified]
- **W3C activity:** the W3C Vibration API implementation report and a March 2026 Devices and Sensors WG list message show the spec is still maintained. — [W3C Vibration API](https://www.w3.org/tr/vibration/); [public-device-apis-log 2026-03](https://lists.w3.org/Archives/Public/public-device-apis-log/2026Mar/0000.html) [search-snippet; contents not read]
- **Chrome requires user activation:** Chrome blocks `navigator.vibrate()` calls made without a user activation, since Chrome 60. — [MDN: Vibration API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API) [not re-verified]

### Inferences
- **Implementation:** `if ('vibrate' in navigator) navigator.vibrate(15)` inside tap handlers for opening gifts and envelopes. Keep pulses short (10–30 ms), since long buzzes feel like errors.
- **On iOS:** either skip haptics, or use a visually hidden `<input type="checkbox" switch>` plus label clicked inside the same tap handler. Accept that it may break. The hidden switch must have `aria-hidden="true"` and `tabindex="-1"` so it doesn't pollute the accessibility tree.
- **Alternatives that work everywhere:** a short visual "squish" (`transform: scale(.96)` for about 80 ms), a soft SFX (only if audio is already unlocked), and a particle burst. Respect `prefers-reduced-motion` for the visual parts.

### Gaps
- Whether the checkbox-switch haptic still fires on programmatic `click()` in iOS 26 was not verified from a primary source.

## Touch: target sizes, affordances for tappable illustrations, hover-free cues, feedback timing, accidental taps

### Takeaway
WCAG 2.2 AA requires 24×24 CSS px targets or equivalent spacing. Aim for 44×44 (WCAG 2.5.5 AAA, Apple HIG) or 48×48 dp (Material). Tappable illustrations need visible, non-hover affordances (pulse/glow, a "tap" hint, cursor-independent cues) and immediate press feedback. Use `click` (not `touchstart`) for activation so that scrolling doesn't trigger opens.

### Cited Findings
- **WCAG 2.5.8 Target Size (Minimum), AA:** targets must be at least 24×24 CSS px. Smaller targets pass if a 24 px-diameter circle centred on each one doesn't intersect another target or circle. Exceptions cover inline text links, essential presentation and unmodified user-agent controls. — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) [fetched]
- **WCAG 2.5.5 Target Size (Enhanced), AAA** uses 44×44 CSS px. The Understanding doc recommends aiming for it for important controls. — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) [fetched]
- **Apple HIG:** hit targets of at least 44×44 pt. — [Apple HIG: Accessibility / Buttons](https://developer.apple.com/design/human-interface-guidelines/accessibility) [not re-verified]
- **Material Design:** touch targets of at least 48×48 dp. — [Material Design: Accessibility basics](https://m3.material.io/foundations/designing/structure) [not re-verified; exact page URL may differ]

### Inferences
- **Tappable objects** (gift boxes, envelopes, photo frames):
  - Make each one a `<button>` wrapping the SVG/IMG, not a `div` with a click handler. This gives keyboard, focus and screen-reader semantics for free.
  - Give it at least a 44×44 px hit area. If the illustration is visually smaller, enlarge the hit area with padding or an `::after` pseudo-element (`inset: -10px`).
- **Hover-free affordances:**
  - A gentle idle "breathing" scale or glow (disabled under reduced motion; use a static ring or badge instead).
  - A small text hint ("tap to open") the first time.
  - A one-time coach-mark arrow.
  - Don't rely on `:hover` or cursor changes. Use `@media (hover: hover)` to add hover styles only where they exist.
- **Feedback timing:**
  - Apply a pressed state on `:active` (CSS, instant). On iOS, `:active` needs a touch listener on the element or ancestor, or `ontouchstart=""` on body. That is long-standing folklore, not verified this session.
  - Start the open animation within about 100 ms of the tap. That is the commonly cited RAIL "response" budget (web.dev RAIL, not re-verified).
  - Remove the grey tap flash with `-webkit-tap-highlight-color: transparent` *only* if you provide your own pressed state.
  - Add `touch-action: manipulation` on interactive elements to remove double-tap-zoom delay without disabling pinch-zoom.
- **Accidental taps during scroll:**
  - Activate on `click`, which browsers suppress after a scroll gesture, not on `touchstart`/`pointerdown`.
  - Keep tappables away from screen edges and from the fixed bottom bar (respect the safe-area inset).
  - Avoid stacking several tappables within 8 px of one another.
- **Bottom controls bar:**
  - Each button should be at least 44×44 with at least 8 px gaps.
  - Add bottom padding for the safe area so the home indicator and Safari's floating toolbar don't overlap the controls.

### Gaps
- The Apple HIG and Material target-size pages were not fetched this session. The values (44 pt, 48 dp) are long-standing and stable, but the URLs should be confirmed.
- There is no primary source for the "<100 ms" feedback figure in this session. The web.dev RAIL model (100 ms response) is the usual citation.

## Accessibility: reduced motion, dialogs/focus, aria-live, keyboard, alt text, contrast over images, flashing, music captions, font sizes

### Takeaway
Implement a full "reduced motion" mode: no scroll-linked parallax, no rain animation, and fades instead of motion. Use native `<dialog>` with `showModal()` for opened objects and letters, since it handles focus trapping and Escape. Keep lightning, sparkle and confetti effects under 3 flashes per second (WCAG 2.3.1). Give personal photos meaningful alt text, and ensure text over images meets 4.5:1 via scrims.

### Cited Findings
- **WCAG 2.3.1 Three Flashes or Below Threshold (A):**
  - Content must not flash more than three times in any one-second period, unless the flash is below the general and red flash thresholds.
  - People are especially sensitive to saturated red flashing, so there is a separate red-flash test.
  - The area threshold dates from WCAG 2.0 and is a 341×256 px block on a 1024×768 reference screen (≈10° of visual field).
  - WCAG 2.2 adds a new working definition of a saturated-red transition based on the R/(R+G+B) ratio.
  - SC 2.3.2 (AAA) forbids more than three flashes per second regardless of size or brightness.

  — [W3C Understanding 2.3.1 (WCAG 2.2)](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html); [W3C Understanding 2.3.2](https://www.w3.org/WAI/WCAG21/Understanding/three-flashes.html) [search-snippet]
- **`prefers-reduced-motion`** is a media feature exposed by iOS (Settings › Accessibility › Motion › Reduce Motion) and Android (Remove animations). Query it in JS with `matchMedia('(prefers-reduced-motion: reduce)')` and listen for `change`. — [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) [not re-verified]
- **WCAG 2.3.3 Animation from Interactions (AAA):** motion animation triggered by interaction should be able to be disabled. **WCAG 2.2.2 Pause, Stop, Hide (A):** auto-moving content lasting more than 5 s needs a pause mechanism. — [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html); [W3C Understanding 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) [not re-verified]
- **WCAG 1.4.2 Audio Control (A):** audio that plays automatically for more than 3 s must have a pause/stop or independent volume control. A start-on-tap design avoids "automatic", but a visible mute is still needed. — [W3C Understanding 1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) [not re-verified]
- **Native `<dialog>`:** `showModal()` makes the rest of the page inert, moves focus into the dialog, closes on Escape, and (in current browsers) returns focus to the invoking element on close. — [MDN: `<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) [not re-verified]
- **WCAG 1.4.3 Contrast (Minimum), AA:** 4.5:1 for normal text and 3:1 for large text (≥24 px, or ≥18.66 px bold). This applies to text over images at the worst-case point of the background. — [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) [not re-verified]

### Inferences
- **Reduced-motion pattern:**
  - Default to motion, and wrap heavy motion in `@media (prefers-reduced-motion: no-preference) { … }` so reduced motion is the safe base.
  - In JS, read `matchMedia` once at init and on `change` to: skip WebGL rain (static image instead), disable parallax and scroll-scrubbed transforms (simple opacity fades are fine), and shorten durations.
  - Provide an in-page "Calm mode / reduce motion" toggle in the bottom controls too, because many users don't know about the OS setting.
- **Scroll-driven CSS:** wrap `animation-timeline` blocks in `@media (prefers-reduced-motion: no-preference)` as well as `@supports`.
- **Dialogs and popovers** for opened gifts and letters:
  - Use `<dialog>` + `showModal()`, with a visible close button (≥44 px) and an `aria-labelledby` heading.
  - Lock background scroll (`body { overflow: hidden }` while open; on iOS also consider `overscroll-behavior: contain` on the dialog).
  - Return focus to the tapped object on close.
  - The `popover` attribute is fine for non-modal tooltips but doesn't trap focus.
- **aria-live:** use it sparingly. One visually hidden `<div aria-live="polite">` for state changes that aren't otherwise announced, e.g. "Music on" / "Music paused", or "Chapter 3 of 6". Don't announce every scroll-triggered caption, because that floods screen-reader users. Narrative text should simply be real DOM text in reading order.
- **Keyboard access:**
  - All interactive objects are `<button>`s, in DOM order matching visual order.
  - Use `:focus-visible` outlines with ≥3:1 contrast. Don't remove outlines.
  - Make sure scroll-pinned sections don't trap Tab.
- **Alt text for personal photos:**
  - Describe what matters emotionally and contextually ("Us laughing on the beach at sunset, her hair blowing across my face"), not "IMG_2041".
  - Decorative petals and hearts get `alt=""` / `aria-hidden="true"`.
  - Canvas/WebGL get `aria-hidden="true"` (rain), or `role="img"` with an `aria-label` if meaningful.
- **Contrast over images:** put a gradient scrim behind text (`linear-gradient(to top, rgba(0,0,0,.6), transparent)`) or a text-shadow plus scrim, and check against the lightest part of each photo. The rain-on-glass refraction makes the background unpredictable, so add a solid or blurred backing panel behind any text over it.
- **Flashing:**
  - Lightning flashes in the rain scene, sparkle bursts and confetti must stay at or below 3 flashes per second. Make lightning a slow fade (≥300 ms) of moderate luminance, never a strobe, and never saturated red-pink full-screen flashes.
  - Disable lightning entirely under reduced motion.
- **Music captions/transcript:** background music without lyrics needs no captions. If a song with lyrics is meaningful (e.g. "our song"), show the title and artist in the mute control or a small "Now playing" label, and optionally link to the lyrics. Any voice message should have a text transcript.
- **Readable type on mobile:**
  - Body text ≥16 px; script/handwritten romantic fonts only for short headings, at larger sizes, with a legible fallback.
  - Line-height around 1.5 and line length around 30–40 characters on phones.
  - Use `rem`/`clamp()` so iOS Dynamic Type / browser zoom scales text, and never disable pinch-zoom.
  - Inputs need ≥16 px to avoid iOS auto-zoom (long-standing behaviour, not verified this session).

### Gaps
- The WCAG 2.2 Understanding page for 2.3.1 was seen only via search snippets. The exact wording of the new red-flash definition was not captured.
- Native `<dialog>` focus-return behaviour across iOS Safari 26 and Chrome Android was not re-verified this session.
- No sources were fetched on screen-reader (VoiceOver/TalkBack) behaviour with CSS scroll-driven animations, e.g. whether content hidden at `opacity: 0` before its scroll range is still read. Content should stay in the accessibility tree regardless, so avoid `visibility: hidden` / `display: none` as the "pre-reveal" state.
