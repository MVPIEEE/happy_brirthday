# Verification report

## Integrated-portrait refinement

Photographic captions, treatment menus, under-photo writing and duplicate art-study cards were removed. Each of the eight primary scenes now uses a selected original or edited treatment. The approved palette, font system, chapter order, birthday decorations, local soundtrack and letter remain intact.

The ink composition has one organic frame and a separate full-environment woven portrait. The weaving draws sampled-colour warp/weft segments, alternating crossings, loose thread ends and curved contrast-following stitches. Its 216 cached weft rows and 144 crossing columns follow normalized scroll progress. Browser checks verified a partially completed row count, all 216 rows at completion, and the same partial count after reverse scrolling. This is an actual incremental canvas construction rather than a fabric overlay on a displayed photograph.

The current photography suite checks absence of captions/menus, all eight images, transparent frameless graphite presentation, weaving, glass, audio playback/mute, letter, candle, replay, reduced motion, direct root and production file opening, no internet requests, and overflow/screenshots at 320, 390, 430 and 1440 CSS pixels. The existing birthday-interaction suite also passed after the composition changes.

Visual review corrected inherited ink-stage vertical centering and increased thread detail. Final masks soften the top and bottom boundaries of the weave and graphite portrait. Screenshots are in previews/integrated-portraits/. A final strict layout pass checked document scroll width against the actual layout viewport width and confirmed innerWidth remained exactly 320, 390, 430 or 1440px. The source originals retain their original geometry and bytes.


## Birthday-decoration enhancement

The existing colours, type system, chapter layout, backgrounds and narrative were preserved. Additions are absolute-positioned margin layers and native surprise dialogs. Ten local SVG drawings support twelve placements across the book, ink pages, atelier, rain, wishes, letter and finale.

The new test suite, tools/birthday-check.mjs, opens index.html directly and checks cake, balloon, gift, hanging wish-card, cupcake and pull/tap ribbon interactions; real pointer activation of the gift; Escape dismissal; replay; existing envelope and candle behavior; reduced motion; eight portrait threads; and no internet requests. Chapter overflow is checked at 320, 390, 430 and 1440 CSS pixels. Screenshots are in previews/birthday-details/.

A visual pass corrected the cake near the book's clipped edge and moved the gift, hat and miniature card below the persistent reading controls. Birthday bunting is kept clear of both controls and headings. The existing offline artwork/music suite is also rerun as a regression check.

Testing uses headless Chrome with SwiftShader and emulated viewports. Physical devices and other browsers remain untested. Artwork is original SVG linework with translucent fills and CSS shading; motion uses visual approximations of strings, floating, spring response and shadows.


## Current enhancement verification

The approved book theme, colour values, typography, materials and chapter sequence were retained. Before changes, five reference screenshots were saved in previews/before-enhancement/. Enhanced screenshots are in previews/after-enhancement/.

The final site uses a checked-in classic JavaScript bundle, direct settings script, local fonts, local images and the supplied local soundtrack. Runtime shader source and rain textures are embedded to avoid file-origin fetch and WebGL texture restrictions. index.html opens directly without installation, a server or internet access.

Verification ran in headless Google Chrome with SwiftShader. Both file:/// project-root and production entries were opened. Mobile tests used emulated 320, 390 and 430px widths, with a 1440px desktop layout. No physical-device or cross-browser claim is made.

The artwork is generated locally from the eight original files. Each photographic thread has color-pencil, monochrome graphite and original-photo states. Minimal background contours are traced from selected source crops. All eight original SHA-256 checksums remained unchanged.

The supplied audio is approximately 58.224 seconds. Playback was checked through a real browser click, advancing media time, looping enabled, fade-in to configured volume, lower letter volume, and fade-out to a paused state. Music remains controlled by the visible Sound button.

The saved test is tools/enhancement-check.mjs. It checks all 24 portrait controls, glass, reverse ink progression, tracing paper, rain optics and clear-glass state, hanging and folded notes, ten wishes, drawn-thread-heart completion, envelope, candle, replay, reduced motion, image decoding, mobile overflow, direct root and production opening, and the absence of internet requests.

The three art styles are procedural image-processing interpretations rather than hand-drawn originals. Refraction, liquid, glass, paper and threads remain physically inspired visual approximations. The local supplied audio is used as provided, with no external music service.

