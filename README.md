# A Rose Between Pages

A birthday book for Kunjune, from Koko. The approved velvet, wine, parchment, rose illustration, serif typography and chapter sequence remain the foundation. The book now includes colour-pencil portraits, graphite studies, original-photo controls, handwritten-style annotations, contour drawings, red threads, hanging notes, touch hearts, and a local soundtrack.

## Open the website

**Open `index.html` directly in your browser.** Keep the project folder together so the local images, fonts, JavaScript and music can load. No installation, localhost, Node.js, backend or internet connection is required.

The same is true of `dist/index.html`, the prepared publishing copy. To share a hosted version, publish the contents of `dist/` with its `public/`, `src/config.js`, `styles.css` and `standalone.js` paths intact.

Music starts from **Sound on**. The supplied local track fades in, loops according to configuration and becomes quieter while the letter is being read. **Sound off** fades and pauses it. Switching away from the tab pauses the music.

## Personalize the gift

Edit `src/config.js` and refresh the page. These settings load directly, including recipient, sender, letter, wishes, sound volume and looping. The current letter preserves the supplied English and Malayalam transliteration. There are ten wishes and eight original photographs.

Portrait treatments are chosen by scene, with no treatment menus or writing below the images. The book opens onto the original portrait. The ink scene pairs a single organically shaped opening with a borderless portrait woven from threads across the background. Later pages use a torn-edge pencil composition, a large graphite portrait dissolving into the paper, a fabric-like blend, a light optical window and a floral portrait fade. The memory index and eight bottom markers still reach all eight photographs.

The hanging heart in the atelier opens a small affectionate note. The folded wish beside the letter reveals an additional birthday wish. Touches and opening notes produce restrained drawn hearts. Exploring the wishes draws a red-thread heart. The candle celebration includes rose-coloured paper petals, gold leaf and drawn hearts.

## Photo mapping

Original files in `photos/` remain untouched.

| ID | Original filename | Primary chapter |
| --- | --- | --- |
| P01 | Kunju1.png | Book opening and glass reveal |
| P02 | Serene Garden Portrait in a Mint Sari.png | First ink page |
| P03 | image copy.png | Second ink page |
| P04 | image copy 3.png | Pigment spread |
| P05 | image copy 2.png | Tracing-paper spread |
| P06 | image copy 5.png | Textile spread |
| P07 | image copy 4.png | Rain window |
| P08 | image.png | Final birthday page |

`src/photos.json` records dimensions, original filenames, optimized outputs, art paths and methods. The colour-pencil and graphite treatments preserve source geometry, facial features, expressions and proportions. They use local image processing with paper grain and directional hatch. Contour illustrations are extracted from selected source-image crops. These are procedural studies. The primary original photographs are not replaced or altered.

## Local assets

- `public/assets/images/` contains optimized WebP originals.
- `public/assets/art/` contains the pencil treatments, contour SVGs and earlier supplementary studies.
- `public/assets/fonts/` contains Liberation Serif regular and italic, with the SIL OFL 1.1 license.
- `public/assets/audio/birthday-music.mp3` is a copy of the supplied track from `sound/`. It is approximately 58 seconds long. No external music service is used.
- `previews/before-enhancement/` and `previews/after-enhancement/` contain reference and enhanced UI screenshots.

## Optional development tools

Node.js is used only by the development and packaging helpers. The checked-in `standalone.js` already runs the site.

```sh
npm run dev
npm run validate
npm run build
npm run preview
```

No external npm packages are needed. The optional development server serves the same direct-file-compatible paths.

To regenerate images after changing originals, use Python with Pillow, then regenerate the browser bundle:

```sh
python3 tools/prepare-assets.py
python3 tools/pencil-art.py
npm run build
```

`tools/standalone.mjs` embeds shader source, photo metadata and small rain-window textures into a classic browser script. This avoids module-fetch and local-image WebGL restrictions under `file://`. Editable settings stay outside that bundle, so changing the letter requires only refreshing the page.

## Rendering and accessibility

One shared animation frame coordinates chapter state, irregular glass fragments, ink progression, portrait reveals, contour strokes, touch hearts and the candle celebration. A single WebGL 2 canvas moves between the ink stage and the rain window. The rain lens samples the selected portrait treatment with approximate refraction, Fresnel edges, ripple displacement and subtle dispersion. Separate HTML images preserve readable access if optics fail.

Natural scrolling is the default. Optional story playback pauses on manual input and ends before wishes and reading. Reduced motion disables traveling hearts, swinging ornaments, moving fragments, particles and pinned ink effects. The letter remains selectable HTML text. Controls support touch, keyboard input and visible focus.

Glass, paper, stitching, pigment and fluid are procedural visual approximations. They do not simulate full physical optics, fluid dynamics or cloth. No facial geometry editing, private-photo upload, tracking, microphone or camera access is used.

See `TEST_REPORT.md` for actual validation, browser checks and limitations. Personal photographs should be shared only with permission and an appropriate hosting audience.

## Birthday details throughout the book

The chapter layout, palette, typography, original photographs and soundtrack are preserved. Twelve margin decorations use ten locally stored, hand-drawn SVG illustrations in `public/assets/illustrations/`. Their linework and translucent washes match the pencil-and-paper materials.

- The opening book has a candlelit cake sticker and birthday bunting. Tap the cake for a wish.
- The ink page has a floating balloon with a moving string. Tap it to release hearts and small birthday shapes.
- The atelier has a ribbon-wrapped gift, a graphite-style party hat and fine pencil sparkles. Tap the gift to unwrap a wish.
- The rain window has a floral sprig and a hanging miniature wish card.
- The wishes page has another small bunting and a curled ribbon. Drag the ribbon down or tap it for petals, stars, hearts and gold confetti.
- The letter has an illustrated birthday cupcake with a glowing candle and an extra wish.
- The final portrait has a restrained sparkle doodle alongside the existing candle celebration.

All interactive illustrations have keyboard-accessible buttons. Surprise notes close with their button or Escape. Decorative motion pauses outside the viewport and respects reduced motion. Replay resets the balloon, gift and ribbon states. The illustrations are compiled into `standalone.js`, so they need no fetches, server or internet connection at runtime.

`tools/birthday-check.mjs` tests the new surprises and layout at 320, 390, 430 and 1440 CSS pixels through direct-file execution. Screenshots are saved in `previews/birthday-details/`.


## Integrated photographic compositions

Photo captions, treatment labels, annotations beneath photographs and comparison controls have been removed. The eight originals remain in the project and in the accessible memory index. Artistic treatments are fixed per scene so the composition stays coherent on every visit.

The ink scene has exactly one framed photograph, inside an asymmetric organic opening. P03 occupies the environment as a woven portrait, with faint graphite repetitions behind it. Its canvas first lays neutral warp strands, then constructs 216 individual coloured weft rows across 144 crossings. The colours come from the source photograph at the same coordinates. Alternating over/under crossings, loose moving ends, highlights and contrast-following curved stitches give the threads depth. Cached individual thread strips keep redraws light. Scroll progress constructs and removes the rows deterministically in either direction. A full photographic bitmap is never painted over the completed weaving.

“A quiet impression” is a borderless, oversized graphite portrait with intersecting soft edge masks and a faint background echo. The colour spread gains colour through an automatic graphite-to-pencil reveal. Textile threads draw a small heart, and the final original portrait dissolves into the floral page.

The weaving is a procedural visual construction, rather than cloth simulation. Its colour grid deliberately renders individual fibers, so it has textile detail rather than full photographic pixel detail. Reduced motion and unavailable Canvas use a clear static portrait. Everything continues to work directly from index.html.

Run tools/photography-check.mjs against a Chrome DevTools session for the current photographic checks. Screenshots are stored in previews/integrated-portraits/.
