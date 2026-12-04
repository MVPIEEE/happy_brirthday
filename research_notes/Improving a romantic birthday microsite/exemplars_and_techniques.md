# Exemplars and Techniques: Interactive Greeting / Love-Letter / Birthday Microsites and Award-Winning Scroll Storytelling

Scope note: research was done through web search and page fetches (December 2026). Several Awwwards and Codrops pages returned HTTP 403 when fetched directly; where details come only from search snippets this is flagged. No personal names or details about the site's sender or recipient were used in any search.

## 1. Which interactive greeting / love / birthday / anniversary web experiences have been featured or awarded, and what made each notable?

### Takeaway
Very few personal-greeting microsites win awards. The recognised ones (mostly Awwwards Honorable Mentions or Site of the Day) share one simple metaphor (a letter, a gift, a hunt for hidden pairs, phases of a poem), a tactile signature interaction (click-and-hold, a spotlight, tap-to-flip cards), and sound used as part of the experience. Awwwards lists no birthday-specific winner. The nearest examples are Valentine's, Mother's Day, Christmas and studio-anniversary pieces.

### Cited Findings
- **Purr and the City (Valentine's Day 2026)** by Alice K. Awwwards Honorable Mention, 21 Feb 2026. Built with CSS, HTML5 and Svelte, tagged Illustration and Fullscreen. Visitors explore a snowy New York City, find hidden "cat couples" and unlock design rewards. Live: https://alicek.design/valentines-day-2026/ — [Awwwards](https://www.awwwards.com/sites/valentines-day)
- **Shaky Love** by Allen Tseng. Awwwards Honorable Mention dated 22 Aug 2026, tagged Three.js, WebGL, GSAP, Sound-Audio and Microinteractions. Its listed elements are: hear "I Love You" in 52 languages through interactive cards; watercolour shader canvases with centre-out wave effects; a particle comet trajectory; a brief opening flash transition; a "Love Passport" drawer; and a rare card drop that switches the theme to a "Pale Moon" palette. Live: https://myshaky.com/love. Ten voters scored it 7.10–8.40 overall (my calculation from the listed votes, about 7.5 on average). — [Awwwards](https://www.awwwards.com/sites/shaky-love)
- **Love Lost** by Jam3. Awwwards Site of the Day, 25 Feb 2018, 7.62/10, with a Dev score of 7.09. Built with WebGL, Three.js, GLSL and GSAP, and tagged Storytelling, Sound-Audio and Texture. It asks visitors to think about loved ones while moving through **five phases of interactive poetry**. Its featured interactions are **click-and-hold** and a **mouse-pointer spotlight**. Live: https://lovelost.jam3.com/ — [Awwwards](https://www.awwwards.com/sites/love-lost)
- **One last Christmas glow** by digitalists. Awwwards Honorable Mention, 11 Dec 2025. An interactive 3D site (Blender, GSAP, WebGL) that adapts a play the studio wrote, set in Vienna at Christmas. Listed elements include an "Interactive glow", a "Shining glow animation triggered by scrolling" and a "3D theatre scene". Live: https://glow.digitalists.at/ — [Awwwards](https://www.awwwards.com/sites/one-last-christmas-glow)
- **Dear Mum** by Comwerks. Awwwards Site of the Day, 1 June 2013, 7.03. A single-page scrolling site made as a personalised Mother's Day gift, described as "a beautiful scrolling love letter". It is older than the requested 2019+ window but is the closest structural match to a scrolling love-letter microsite. — [Awwwards](https://www.awwwards.com/sites/dear-mum-1)
- **Spotify Love Notes** was an Awwwards Site of the Day in 2016 (from a search snippet; the page was not fetched). It generates a Valentine's playlist whose song titles spell out a secret message. — [Awwwards](https://www.awwwards.com/sites/love-notes)
- Awwwards' "Year of Love" inspiration collection includes elements such as "Wall of love", a quiz, a WebGL background effect and "Generate a love letter" (from a search snippet). — [Awwwards](https://www.awwwards.com/inspiration/wall-of-love-year-of-love)
- Anniversary or celebration pieces with Awwwards listings: **Buzzvel 5 Years**, an immersive anniversary experience (award level not confirmed), and **Vitra Gift Finder**, an Honorable Mention on 28 Nov 2022 described as a playful interactive cloud for browsing gifts (from search snippets). — [Awwwards Buzzvel](https://www.awwwards.com/sites/buzzvel-5-years); [Awwwards Vitra](https://www.awwwards.com/sites/vitra-gift-finder)
- **Google's birthday Doodles.** In the 2021 (23rd birthday) Doodle the "l" is a flickering candle on a two-tier chocolate cake, so the candle is part of the logo. The 2017 (19th) Doodle was an interactive "Birthday Surprise Spinner" that served 19 past Doodle games. Searching "happy birthday" triggers falling confetti as an Easter egg. — [9to5Google 2021](https://9to5google.com/2021/09/26/google-23rd-birthday-doodle/); [Fortune 2017](https://fortune.com/2017/09/27/google-doodle-birthday/)
- Common non-award indie patterns, such as the DEV "Envelope of Love" (a note, floating hearts, Yes/No buttons) and BeMyValentine (a "No" button that runs away). They are popular on Product Hunt and DEV but not award-recognised. — [DEV](https://dev.to/vaibhav_rathod_51969d61cb/envelope-of-love-1ch7); [Product Hunt](https://www.producthunt.com/posts/bemyvalentine)

### Inferences
- The recognised love pieces each have **one central metaphor plus a "rare/secret" reward**: Shaky Love's rare card drop that changes the palette, Purr's hidden cat couples that unlock rewards, the secret message in Love Notes. The "garden of wishes" (10 tappable objects) could adopt this directly: after all 10 are found, reveal an extra item or palette shift (for example, the red thread tightening into a heart).
- Love Lost's split into **"five phases"** and its **click-and-hold** interaction fit the existing chapter structure well. A press-and-hold (rather than tap) to break the glass cover or to lift the envelope flap adds deliberate, tactile weight. Press-and-hold also gives the gesture an obvious unit of time to fill with a progress ring.
- Shaky Love's "brief opening flash transition" and "centre-out wave" watercolour shader support a short intro rather than a long one. Its watercolour shader is a direct precedent for a watercolour or pencil reveal on the portrait spreads.
- Google's 2021 Doodle shows that the candle can double as a typographic or brand element (the candle is a letter). This could work as a finale detail, with the candle as the "1" in the age or the "i" in a word.

### Gaps
- I found no awarded (Awwwards, FWA, CSSDA or Webby) **birthday-specific** personal microsite. The FWA and CSS Design Awards galleries were not searchable in this pass, so equivalent winners there remain unverified.
- Jury commentary for these entries is not public on the listing pages; only element titles and scores were available.
- The Awwwards pages for Spotify Love Notes, Buzzvel and Vitra were not fetched, so their award levels and dates rest on snippets only.

## 2. Which award-winning scroll-storytelling sites demonstrate relevant techniques (pinned scenes, scroll-scrubbed animation, chaptering, progress cues, sound, scene transitions)?

### Takeaway
The reference points are: NYT "Snow Fall" (the origin of the genre); Apple-style canvas image-sequence scrubbing; studio sites from Lusion, Active Theory and Bruno Simon that win Site of the Year with one continuous world or scene transitions; and NRK's production use of native CSS scroll-driven animations. That last one is the most transferable to a vanilla, file-openable site.

### Cited Findings
- **NYT "Snow Fall: The Avalanche at Tunnel Creek" (2012)**, by John Branch, won a Peabody (Interactive, 2012) and the 2013 Pulitzer for Feature Writing. Its Webby status is reported inconsistently: MIT Docubase lists a Webby for Best Documentary Series, while the Webby site shows a People's Voice entry for Best Use of Interactive Video. — [Peabody](https://peabodyawards.com/?p=10608); [Pulitzer](https://www.pulitzer.org/winners/john-branch); [Webby](https://winners.webbyawards.com/2013/video-film/performance-craft/best-use-of-interactive-video/146927/snow-fall-the-avalanche-at-tunnel-creek); [MIT Docubase](https://docubase.mit.edu/project/snow-fall/); build notes in [Source/OpenNews "How we made Snow Fall"](https://source.opennews.org/articles/how-we-made-snow-fall/)
- **NRK (Norwegian broadcaster) case study, Chrome Developers.** This is production scrollytelling built on CSS scroll-driven animations: `animation-timeline: view()` with `animation-range` (for example `entry 100% exit 100%`) for fade-ups, and a ViewTimeline in the Web Animations API with `rangeStart`/`rangeEnd` (for example `contain 30%` to `contain 70%`) for letter-by-letter typography. Other details:
  - A custom `<scroll-animation-driver>` element applies ViewTimelines to Lottie, mp4, three.js, canvas or KeyframeEffect layers.
  - Scroll-snap carousels are dimmed with an inline-axis ViewTimeline.
  - In one story, a ViewTimeline triggers and then `await anim.finished` starts time-based child animations.
  - A polyfill loads only when `ScrollTimeline` is missing, with `@supports` fallbacks that write a `--fallback-progress` CSS variable from a rAF scroll listener.
  - Reduced motion is checked in both CSS and JS (`matchMedia`). Content must stay available with reduced motion on and in print, and large brightness or contrast jumps are avoided because of seizure risk.
  - Measured task time was about 1 ms with JS versus about 0.16 ms with scroll-driven animations, at 6x CPU slowdown.
  — [Chrome Developers: NRK case study](https://developer.chrome.com/blog/nrk-casestudy?hl=en)
- **Chrome's scrollytelling guidance** recommends the following pattern:
  - Tracker elements declare `view-timeline`, and `timeline-scope` on a shared ancestor exposes those timelines to animated elements elsewhere.
  - Animated elements bind with `animation-timeline` and `animation-range`.
  - Feature-detect with `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`; both checks are needed to filter out partial support.
  - The JS fallback is an IntersectionObserver with many thresholds, and content stays visible if JS doesn't run.
  - Animate only `transform` and `opacity`.
  - Don't use the `scroll-timeline` polyfill ("not feature complete"). Decorative animations can be progressive enhancement with no fallback.
  — [Chrome Developers: Scrollytelling guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling)
- **Apple product-page scrubbing.** CSS-Tricks recreated the AirPods Pro hero "light pass": a pre-rendered frame sequence is drawn to a `<canvas>`, with the frame index mapped from scroll progress (scrollTop divided by scrollable height). Apple's mobile fallback replaced the whole sequence with a single image. GreenSock suggests making the sequence part of a timeline with a ScrollTrigger attached. — [CSS-Tricks](https://css-tricks.com/?p=308477); [setproduct](https://setproduct.com/blog/how-to-3d-animate-scroll); [GSAP forum](https://gsap.com/community/forums/topic/25188-airpods-image-sequence-animation-using-scrolltrigger/)
- **Codrops, "How to Build Cinematic 3D Scroll Experiences with GSAP" (19 Nov 2025)** uses ScrollTrigger, ScrollSmoother and SplitText to coordinate camera moves with text "beats". A related Codrops "Sticky Grid Scroll" tutorial pairs a sticky layout with ScrollTrigger and syncs Lenis smooth scroll to GSAP's ticker. The full article returned 403, so these details come from snippets. — [Codrops](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/); [Codrops Sticky Grid](https://tympanus.net/codrops/?p=106424); demo repo [GitHub](https://github.com/JosephASG/codrops-cinematic-scroll-animations)
- The standard GSAP pinned-scene recipe is to pin a section with `end: "+=200%"` and set `scrub` so the timeline progress follows scroll. — [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger)
- **Lusion v3** won Awwwards **Site of the Year 2023** and Developer Site of the Year. Lusion describes itself as a studio "specializing in storytelling web experiences". — [Awwwards SOTY 2023](https://awwwards.com/annual-awards-2023/site-of-the-year); [Awwwards Developer SOTY 2023](https://www.awwwards.com/annual-awards-2023/developer-site-of-the-year)
- **Active Theory**: Prometheus Fuels is listed in the Awwwards hall of fame as a 2021 Site of the Year, and Active Theory v4 won Site of the Month in January 2018. Its Webby entry says the site moves from a single landing scene to multiple scenes, which "adds to the storytelling". — [Awwwards hall of fame](https://annuals.awwwards.com/hall-of-fame); [Awwwards SOTM](https://www.awwwards.com/active-theory-v4-wins-january-2018-site-of-the-month.html); [Webby](https://www.webbyawards.com/crafted-with-code/active-theory)
- **Bruno Simon's portfolio** (drive a toy car through a 3D world) was Awwwards Site of the Month in November 2019 and then Site of the Year, with more than 400,000 visits. A rebuild five years later runs on WebGPU via Three.js TSL where available and received Portfolio Honors (Dec 2025) plus a Developer Award and Site of the Month (Jan 2026). — [Awwwards SOTM 2019](https://awwwards.com/bruno-simon-portfolio-wins-site-of-the-month-november.html); [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [Pastel blog](https://usepastel.com/blog/how-a-design-portfolio-got-the-attention-of-400-000-visitors); [Medium case study](https://medium.com/@bruno_simon/bruno-simon-portfolio-case-study-960402cc259b)

### Inferences
- For a file-openable vanilla site, the most robust hybrid looks like this:
  - Native CSS `view()` timelines for simple reveals: chapter titles, the ribbon/ink fade-ins, the portrait spreads.
  - A small locally bundled GSAP + ScrollTrigger only for genuinely pinned, scrubbed scenes (the ribbon/ink chapter and perhaps the rain-on-glass reveal).
  - An IntersectionObserver fallback that leaves content visible.

  This matches both the Chrome guidance and NRK's production approach.
- NRK's "ViewTimeline triggers, then a time-based animation plays to completion" pattern suits moments that shouldn't be scrubbable backwards mid-gesture, such as the envelope opening or confetti. Trigger these on entering view, then let them play.
- An Apple-style image sequence is the cheapest way to get a "hand-drawn" pencil-to-colour transition on mobile, since it is pre-rendered rather than shaded live. It works only if frame count and size are kept small, and needs Apple's single-image fallback for weak devices.
- Bruno Simon and Active Theory suggest that "one continuous world", or explicit scene-to-scene transitions, reads as storytelling. For this site, the red thread could become the literal connective tissue between chapters instead of only appearing in the garden.

### Gaps
- I could not retrieve primary case studies from Resn, Locomotive or 14islands in this pass. No specific techniques are attributed to them here.
- The Lusion Codrops interview (https://tympanus.net/codrops/?p=113188) returned 403, so no direct Lusion quotes on onboarding or sound could be captured.
- No Smashing Magazine scrollytelling article was retrieved.

## 3. Relevant Codrops / CodePen demos and tutorials (envelope, handwriting/ink, rope physics, confetti, candles, page-curl/book, watercolour/pencil shaders)

### Takeaway
Ready-made, vanilla-friendly references exist for almost every component in the brief. Many of the best Codrops pieces predate 2019 but remain the canonical implementations (Rain & Water, BookBlock, CSS 3D books, PFold). Newer Codrops shader work is mostly Three.js or React Three Fiber and would need porting to raw WebGL.

### Cited Findings
**Envelope / paper unfold**
- Codrops **PFold**: an experimental plugin that unfolds an element "just like a piece of paper", with configurable direction and number of steps. It is jQuery-based, but the 3D-transform fold technique ports to vanilla JS. — [Codrops PFold](https://tympanus.net/codrops/?p=11459)
- CSS envelope pens:
  - vcmg: letter animation on hover with a "sending" effect — [CodePen vcmg](https://codepen.io/vcmg/pen/jPMbEL)
  - orzoon: open and close buttons with flip keyframes — [CodePen orzoon](https://codepen.io/orzoon/pen/zpNWpy)
  - nur-fatin-auni: CSS-only envelope toggled by an `.is-open` class — [CodePen nur-fatin-auni](https://codepen.io/nur-fatin-auni/pen/EaaQYeE)
- Tutorial: a letter pulled out of the envelope and put back with keyframes. — [Medium "How To Make An Interactive Envelope"](https://medium.com/web-for-you/how-to-make-a-interactive-envelope-9df970614eea)

**Handwriting / ink reveal**
- CSS-Tricks: if stroke width is even throughout, animate `stroke-dasharray` and `stroke-dashoffset`. Calligraphy with variable stroke width is the harder case and needs masks. The path length can be calculated once and hardcoded in CSS. — [CSS-Tricks "Animate Calligraphy with SVG"](https://css-tricks.com/?p=320370)
- Setting `pathLength="1"` on the path lets the same CSS work on any stroked path without measuring it. — [Stefan Judis](https://www.stefanjudis.com/blog/pathlength-makes-makes-svg-path-animations-easier-to-manage)
- GSAP's DrawSVG plugin wraps the same dashoffset/dasharray mechanism. — [CSS-Tricks](https://css-tricks.com/?p=301196)
- Tuts+ covers making a signature appear to be written, with sequential strokes. — [Tuts+](https://webdesign.tutsplus.com/sign-on-the-dotted-line-animating-your-own-svg-signature--cms-23846t)

**String / rope physics (red thread)**
- guerrillacontra: interactive 2D canvas rope with stabilised Verlet integration and motion blur, ES6. — [CodePen](https://codepen.io/guerrillacontra/pen/XPZeww); [GitHub](https://github.com/guerrillacontra/html5-es6-physics-rope)
- shshaw's minimal Verlet rope gist (tiny engine plus a rAF loop). — [Gist](https://gist.github.com/shshaw/6db07c4c1dfc6f1b6269d3d75a63ac98)
- Rope physics built up from constraints. — [explosion-scratch blog](https://explosion-scratch.github.io/blog/rope-simulation)
- Lightweight engine options: Verly.js and verlet-js. — [Verly.js docs](https://anuraghazra.github.io/Verly.js/docs); [SitePoint: Verlet.js intro](https://www.sitepoint.com/an-introduction-to-verlet-js/)

**Confetti**
- **canvas-confetti** (catdad) is a small, dependency-free library with a `disableForReducedMotion` option. The option is off by default; when it suppresses a burst, the `confetti()` promise resolves immediately. It can be set per burst or on a custom canvas instance. — [GitHub catdad/canvas-confetti](https://www.github.com/catdad/canvas-confetti/issues/228); [unpkg README](https://unpkg.com/canvas-confetti@1.4.0/README.md)

**Candle flames / cake**
- Pure-CSS cakes and candles with CSS-shape flames and flicker keyframes: [lenasta92579651](https://codepen.io/lenasta92579651/pen/QWjmzZK), [ludomydla](https://codepen.io/ludomydla/pen/bOBZVj), [ajayadav09](https://codepen.io/ajayadav09/pen/pjQyzK)
- Multi-candle pens: [RachelSeale (four candles)](https://codepen.io/RachelSeale/pen/PdROKJ) and [anon (nine candles toggled by checkboxes)](https://codepen.io/anon/pen/WrQZqX)
- Click to blow out: [jimthejelly](https://codepen.io/jimthejelly/pen/gOgoKNy)
- Classic flame code by dazulu, reused in a gist. — [Gist](https://gist.github.com/adamazing/8792341)

**Page-curl / book**
- Codrops "Animated Books with CSS 3D Transforms" (2013): the hardcover is built from three cubes (front cover, spine, back cover), with pseudo-elements for thickness. — [Codrops](https://tympanus.net/codrops/2013/07/11/animated-books-with-css-3d-transforms/)
- Codrops BookBlock (Revised) and "Page Flip Layout": fullscreen page-flip layouts. — [BookBlock Revised](https://tympanus.net/codrops/?p=15251); [Page Flip Layout](https://tympanus.net/codrops/?p=36406)
- web.dev's 20thingsilearned case study: a canvas page flip with a realistic curl. — [web.dev](https://web.dev/case-studies/20things-pageflip)
- webgl-page-curl (npm): screenshots the element into a canvas overlay and peels it with WebGL. — [npm](https://npmjs.com/package/webgl-page-curl)
- A single-pass fragment shader that takes two textures and a progress uniform. — [alvarotrigo](https://alvarotrigo.com/fullPage/page-flip-effect/)
- Step-by-step CSS 3D book: `perspective` plus `preserve-3d` on the container, then `rotateY`. — [DEV scastiel](https://dev.to/scastiel/create-an-animated-3d-book-in-css-step-by-step-26ic)

**Rain on glass**
- Codrops "Rain & Water Effect Experiments" (Lucas Bebber, 4 Nov 2015):
  - Small drops are rendered on a separate canvas that is used as a shader texture.
  - Big drops erase small ones by drawing a circle with a composite operation.
  - Refraction works like normal mapping.
  - Licence: free to integrate in personal or commercial projects, but not to redistribute "as-is".
  — [Codrops](https://tympanus.net/codrops/2015/11/04/rain-water-effect-experiments/); [GitHub codrops/RainEffect](https://awesome.ecosyste.ms/projects/github.com%2Fcodrops%2FRainEffect)
- Raindrop FX is an optimised WebGL2 derivative of it. — [npm raindrop-fx](https://www.npmjs.com/package/raindrop-fx)

**Pencil / watercolour / reveal shaders**
- Codrops "Sketchy Pencil Effect with Three.js Post-Processing" (Maya Nedeljković Batić, 29 Nov 2022): builds a custom render pass by extending `Pass` rather than using a ShaderPass. — [Codrops](https://tympanus.net/codrops/2022/11/29/sketchy-pencil-effect-with-three-js-post-processing/); repo [mayacoda/pencil-lines](https://relatedrepos.com/gh/mayacoda/pencil-lines)
- Codrops "How to Animate WebGL Shaders with GSAP: Ripples, Reveals, and Dynamic Blur Effects" (8 Oct 2025). — [Codrops](https://tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap-ripples-reveals-and-dynamic-blur-effects/)
- Codrops "WebGL Shader Techniques for Dynamic Image Transitions" (22 Jan 2025). — [Codrops](https://tympanus.net/codrops/2025/01/22/webgl-shader-techniques-for-dynamic-image-transitions/)
- Codrops "On-Scroll Revealing WebGL Images" (7 Feb 2024). — [Codrops](https://tympanus.net/codrops/2024/02/07/on-scroll-revealing-webgl-image-explorations/)
- Codrops shader reveal driven by an animated progress uniform (R3F + GLSL, 2 Dec 2024). — [Codrops](https://tympanus.net/codrops/2024/12/02/how-to-code-a-shader-based-reveal-effect-with-react-three-fiber-glsl/)

### Inferences
- For the **red thread**, a Verlet rope with about 20–40 points per segment, drawn as a smoothed quadratic path on 2D canvas (or written into an SVG `d` attribute), is enough. It does not need WebGL. Pin the endpoints to the wish objects and let a tap "pluck" the rope by adding velocity to its middle points.
- The **pencil-to-colour portrait** can be a single raw-WebGL fragment shader that mixes graphite and colour textures through a noise-thresholded progress mask (the "reveal with a progress uniform" idea from the Codrops reveal tutorials, ported out of R3F). Edge darkening at the threshold gives an ink or watercolour bleed. A cheaper fallback is a CSS `mask-image` with an animated noise PNG.
- **Confetti**: use canvas-confetti locally with `disableForReducedMotion: true`. Its promise resolving immediately makes it easy to chain the next finale step whether or not confetti ran.
- **Candle blow-out via microphone** (getUserMedia plus an AnalyserNode RMS threshold) is my own suggestion and was not found in any surveyed demo. It needs a permission prompt, probably needs HTTPS or localhost (not `file://`), and should always offer a tap fallback.
- **Licence check**: the Codrops RainEffect licence permits use in a project but forbids redistributing it as-is. It is fine to adapt in a personal site but should be credited.

### Gaps
- I found no dedicated Codrops envelope tutorial and no dedicated Codrops watercolour-reveal tutorial. The closest are PFold and the generic shader-reveal tutorials.
- I found no surveyed CodePen that uses the microphone to blow out candles.
- The code quality and licensing of individual CodePens were not verified; per organisational policy, review any adopted code before use.

## 4. Common patterns these sites share (onboarding cue / audio unlock, progress indication, skip/replay, ending screens, shareability)

### Takeaway
"Tap to begin" is technically required, not just a style choice: browsers keep a Web Audio `AudioContext` suspended until a user gesture. Award pieces also commonly use a short opening transition, clear chapter or phase structure, and a hidden reward or replay loop. Explicit research on skip, replay and share conventions was thin.

### Cited Findings
- From Chrome 71, the autoplay policy covers Web Audio. An `AudioContext` created before a user gesture starts `suspended` and must be resumed with `context.resume()` inside a click or tap handler; Chrome grants no site exemptions. For cross-origin iframes, `allow="autoplay"` is required. Testing flag: `--autoplay-policy=no-user-gesture-required`. — [Chrome: Autoplay policy](https://developer.chrome.com/blog/autoplay); [Chrome: Web Audio, Autoplay Policy and Games](https://developer.chrome.com/blog/web-audio-autoplay?hl=en)
- NZZ's lessons from its first scrollytelling piece include failing to **prepare readers for the scroll experience**, i.e. no onboarding cue (from a search snippet). — [NZZ Open / Medium](https://medium.com/nzz-open/four-insights-from-our-first-scroller-77174e3397bc)
- NN/g recommends visible sticky navigation as an escape route, because users without one struggled to recover from confusing scrolljacks. — [NN/g Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- Award love pieces use a **short** opening (Shaky Love's "brief opening flash transition"), **discrete phases** (Love Lost's five phases of poetry), and **collect-and-unlock rewards** (Purr and the City's hidden cat couples unlock rewards; Shaky Love's rare card drop changes the theme). — [Awwwards Shaky Love](https://www.awwwards.com/sites/shaky-love); [Awwwards Love Lost](https://www.awwwards.com/sites/love-lost); [Awwwards Purr and the City](https://www.awwwards.com/sites/valentines-day)
- NRK's production system gives designers visual start and end cues and real-time previews in their CMS, which suggests authoring-time tuning of scroll ranges matters. — [Chrome: NRK case study](https://developer.chrome.com/blog/nrk-casestudy?hl=en)
- Shaky Love's "Love Passport" drawer, which shows an "emotional data matrix", is an example of an end-of-experience summary or keepsake panel. — [Awwwards Shaky Love](https://www.awwwards.com/sites/shaky-love)

### Inferences
- The cover's glass-shatter should *be* the "tap to begin" gesture: the first tap or hold both breaks the glass and calls `audioCtx.resume()`. Create or resume the AudioContext synchronously inside that handler, and preload or decode audio before the gesture so sound starts at once. Provide a persistent mute toggle.
- **Progress**: a thin, unobtrusive chapter indicator gives a sense of length and an escape route without breaking the mood. Examples: a thread that fills along the edge, or a row of seven small icons for cover, ribbon, portraits, rain, garden, letter and cake. It addresses the NN/g escape-route finding.
- **Skip / replay**: offer "skip to the letter" or "skip to the cake" after the first chapter. Add a "replay" or "relight the candles" option on the finale, and remember progress in `localStorage`. The garden could show a counter ("7 of 10 wishes found") on the Purr/Shaky collect-and-unlock model.
- **Ending screen**: a keepsake moment such as a final still composite or a downloadable card (canvas `toBlob`), modelled on Shaky Love's "Passport" drawer. Native `navigator.share` works only on HTTPS, not `file://`.

### Gaps
- I found no authoritative survey or study of skip, replay or share conventions across award-winning microsites. The patterns above are inferred from individual exemplars.
- Direct Lusion and Active Theory statements on loaders and sound onboarding could not be retrieved (403).

## 5. Common mistakes critics cite (scroll-jacking, overlong intros, motion overload, poor mobile performance)

### Takeaway
The best-evidenced criticism is of **scrolljacking**, especially on mobile and when text must be read while scroll behaviour is altered. It is followed by vestibular and motion-sensitivity issues, mobile viewport bugs with `vh`, and overlong step sequences that fatigue phone readers.

### Cited Findings
- NN/g (Sara Paul, 6 Aug 2023) reports:
  - Most participants were at least mildly disoriented, and long scrolljacks were worse; some users thought the page was broken.
  - Altering scroll speed or direction feels like a loss of control.
  - The worst case is changing scroll behaviour while users must read animated text.
  - Problems are amplified on mobile.
  - Too-fast scroll rates make users miss content, and too-slow rates cause fatigue.
  - Verdict: "scrolljacking leads to more user pain than benefits."

  Guidelines if it is used anyway: justify its purpose; tune the rate through testing; mix in normal-scrolling sections; keep direction consistent (no horizontal movement from vertical gestures); minimise text inside scrolljacks; avoid it on mobile or build a separate mobile version; keep it below the fold. — [NN/g](https://www.nngroup.com/articles/scrolljacking-101/)
- The Pudding (Russell Samora, April 2017) advises:
  - Plan mobile-first.
  - Avoid steppers and swipe/tap navigation that "overrides default scrolling behavior".
  - **Don't use `vh` units for step heights.** Mobile toolbars change the viewport height mid-scroll; compute pixel heights from `window.innerHeight` on load and resize instead.
  - Keep `matchMedia` breakpoints in sync with CSS.
  - Separate setup from drawing so resize doesn't rebuild everything.
  - Remove hover interactions, which misfire while scrolling.
  - Keep step counts short, because what is fine on desktop fatigues on mobile.

  — [The Pudding](https://pudding.cool/process/responsive-scrollytelling/)
- eagereyes, "The Scrollytelling Scourge", calls scrollytelling often awkward and brittle, and argues scroll-jacking removes user control. — [eagereyes via Harvard tagteam](https://tagteam.harvard.edu/hub_feeds/1977/feed_items/2177427)
- Trent Walton argues users' scrolling expectations shouldn't be sacrificed for narrative (reported secondhand). — [Creative Bloq](https://www.creativebloq.com/netmag/dangers-scroll-hijacking-web-design-81412684)
- Motion and accessibility guidance:
  - WCAG SC 2.3.3 (AAA) covers non-essential animation triggered by interaction. Sufficient techniques are C39 (CSS `prefers-reduced-motion`) and SCR40 (checking the query in JS). — [W3C Understanding 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions); [W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
  - NRK adds: keep content available under reduced motion, make sure keyboard and screen-reader users don't miss crucial info when scrolling in steps, keep scroll-revealed content consistent for OS-zoom users, and avoid large brightness or contrast flashes. — [Chrome: NRK case study](https://developer.chrome.com/blog/nrk-casestudy?hl=en)
- Performance: use scroll-driven animations or compositor-only properties (`transform`, `opacity`). NRK measured about 1 ms versus 0.16 ms per task at 6x CPU slowdown, against a 16.7 ms frame budget. — [Chrome: NRK case study](https://developer.chrome.com/blog/nrk-casestudy?hl=en); [Chrome scrollytelling guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling)
- Apple's own fallback for scroll image sequences on mobile is to replace the sequence with a single image. — [setproduct](https://setproduct.com/blog/how-to-3d-animate-scroll)
- On canvas-confetti, an issue thread argues that if a user prefers reduced motion, the effect simply shouldn't run, which criticises the option being off by default. — [GitHub issue #228](https://www.github.com/catdad/canvas-confetti/issues/228)

### Inferences
- Use **pinned, scrubbed sections** (GSAP `pin` + `scrub`, or CSS `position: sticky` plus a view timeline) **instead of** altering scroll speed. Pinning keeps native scroll physics, which NN/g identifies as the core of the scrolljacking complaint. Avoid Lenis or ScrollSmoother-style smoothing on mobile.
- Keep letter text **outside** scrubbed animation, or fully static once revealed. NN/g's worst case is reading text while scroll behaviour is altered.
- Size pinned scroll distances in px from `innerHeight` (or use `svh`/`lvh`/`dvh` deliberately) to avoid the mobile toolbar jump The Pudding describes.
- Budget heavy GPU effects (rain-on-glass, pencil shader, glass shatter) so that **only one WebGL context is live at a time**. Pause offscreen rAF loops with IntersectionObserver, and fall back to static images under `prefers-reduced-motion` or on low-memory devices (`navigator.deviceMemory`, Chrome only).
- Under reduced motion, the glass-shatter and confetti should become a simple cross-fade, and everything (letter, wishes) must remain reachable.

### Gaps
- I found no quantitative study of "overlong intro" abandonment specific to greeting microsites. The criticism is general (NN/g's disorientation and fatigue findings; The Pudding's "keep pacing short").
- No critic commentary specific to love or birthday microsites was found; the critiques come from editorial scrollytelling and UX research.
