# A Rose Between Pages

An intimate birthday book with eight supplied photographs, burgundy ink, antique optical glass, a rain window, paper wishes and a love letter. The original photos stay visible in clear HTML image elements. The experience uses natural scrolling with an optional guided mode.

## Run

Requires Node.js 20 or later. There are no external runtime packages.

```sh
npm install
npm run dev
```

Open the printed local address. Serve over HTTP so modules, GLSL and the photo manifest load correctly.

```sh
npm run validate
npm run build
npm run preview
```

The production output is `dist/`. Publish that directory to a static host. The build removes the previous `dist/` before copying current assets. It excludes `photos/`, tools, and documentation. Source originals remain local and untouched. Get the subject’s permission before publishing personal photographs and choose access-controlled hosting for private content.

## Personalize

Edit `src/config.js` for the recipient, sender, optional date, dedication, letter, closing message, ten wishes, eight captions, colors and sound settings. The recipient is Kunjune, and the sender remains editable. The salutation and letter preserve the supplied personal message. Every wish can be read independently. The letter never requires completing the wishes.

The eight-photo manifest is `src/photos.json`. It records original filenames, dimensions, alt text, focal coordinates, chapter assignments, local output variants and derivative methods. Images retain their source aspect ratios and use `object-fit: contain` where a frame constrains them.

| ID | Original file in photos/ | Primary chapter |
| --- | --- | --- |
| P01 | Kunju1.png | Book opening and glass reveal |
| P02 | Serene Garden Portrait in a Mint Sari.png | First ink page |
| P03 | image copy.png | Second ink page |
| P04 | image copy 3.png | Pigment spread |
| P05 | image copy 2.png | Tracing-paper spread |
| P06 | image copy 5.png | Textile spread |
| P07 | image copy 4.png | Rain window |
| P08 | image.png | Final birthday page |

To re-encode these originals, run `python3 tools/prepare-assets.py`. This requires Pillow and preserves originals. It corrects orientation, strips metadata by re-encoding into RGB, and creates WebP widths up to 480, 800 and 1200 without upscaling. Changing filenames or photo count requires updating the asset preparation mapping and corresponding HTML image entries. Run validation afterward.

## Artwork

Three supplemental studies are produced locally with Pillow, using the original supplied photos as inputs. P04 uses smoothing and color processing for a pigment study, P05 uses a graphite-like dodge conversion, and P06 uses resampling and a woven line texture. These are procedural interpretations, rather than hand-painted originals. Their inputs and methods are recorded in the manifest. They are shown beside or above a clear original, with tracing paper that lifts away. No portraits were sent to an external image service for this redesign.

The rose illustration is an original inline SVG. Paper grain, velvet, thread, page edges and silk are procedural CSS textures. The heading serif is bundled locally as Liberation Serif regular and italic in WOFF2 format, under SIL Open Font License 1.1. The copyright and license are in assets/fonts/LICENSE.txt. Controls use the system sans-serif stack. No remote font requests are made.

## Rendering and interaction

- One shared animation frame coordinates chapter state, optical rendering, fracture trajectories, scroll reveals and finale particles.
- A single WebGL 2 canvas moves between the ink stage and the rain window. The shader calculates a signed-distance ink stream, droplet merging, warm edge highlights, portrait-texture refraction, approximate Fresnel reflections and bounded RGB dispersion.
- The optical plate uses a seeded irregular triangular mesh aligned to its rectangle. Pieces have separate trajectories, delay, rotation and damping. The portrait stays on a stable HTML plane.
- Scroll position controls the ink stream and photo masks in both directions. Natural scroll remains available throughout.
- Optional **Play the story** advances only to the wishes. Manual wheel, touch, keyboard or pointer input cancels playback. Opening wishes, reading the letter and the finale stay under visitor control.
- Native details elements provide ten keyboard-accessible paper wishes. The memory dialog and eight bottom markers reach every primary photo.
- A warm original Web Audio chord plays only after explicit activation. The letter chapter is silent.
- Replay resets the book, wishes, letter, candle and progression without re-registering handlers.

## Fallbacks and limits

The fluid and glass are efficient procedural optical approximations. They do not trace full physical light paths or simulate fluid dynamics. The ink’s WebGL field accompanies a deterministic CSS photo mask. The rain lens samples the actual P07 portrait, while its resting distortion is restrained to preserve clarity.

When WebGL fails, the original window photograph remains visible and a scroll-drawn SVG ink path accompanies the photo reveals. Reduced motion removes pinned ink progression, moving fragments and particles, displays both ink photos in reading order, and opens the letter. Without JavaScript, the primary photographs, wishes and letter remain available through HTML and native details elements.

Mobile rendering caps pixel ratio, reduces fragment count and lowers resolution when measured frame times rise. Drawing pauses when the tab is hidden. GPU resources are disposed on page exit and context loss leaves a readable original. No fixed frame rate is claimed. See `TEST_REPORT.md` for actual checks and measured sizes.


## Acceptance checks

`tools/browser-check.mjs` contains the browser walkthrough. It requires Node.js 22+, the production server at `http://127.0.0.1:4173`, and a Chrome instance with DevTools enabled at port 9223. Start `npm run preview`, launch Chrome with `--remote-debugging-port=9223` using a separate profile, then run `node tools/browser-check.mjs`. The check writes screenshots under `/tmp/rose-qa-*.png`. Headless Chrome with SwiftShader was used in this workspace.

The walkthrough covers all chapters at 320, 390, 430 and 1440 CSS pixels, reverse ink progression, keyboard wishes, memory links, sound toggles, reduced motion, slow-network loading, unavailable WebGL, context loss, and no-JavaScript HTML.

The visible red thread, cover seal and parallax, fracture-to-glint motion, drawn pencil accents, stitched border, refractive rain ripple, letter rose stroke and final garden share the page's narrative. Artwork remains a supplemental procedural interpretation, with the unmodified portrait dominant.
