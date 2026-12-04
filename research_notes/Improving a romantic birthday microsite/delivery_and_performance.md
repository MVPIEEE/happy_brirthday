# Private delivery and mobile performance for a small (~8 MB) static birthday microsite

Research date: 2026-12-04. Pricing and plan details below were read from vendor pages on this date unless another date is given. Vendor plans changed a lot in 2025-2026 (Netlify moved to credit-based plans, Cloudflare and Netlify both launched or refreshed anonymous drag-and-drop deploys in July 2026), so re-check before relying on any figure.

Notes on sourcing: points marked "(background knowledge, not re-verified this session)" come from long-standing, widely documented platform behaviour that I did not fetch a primary source for during this session. The report writer should treat them as lower confidence or check them.

---

## 1. Can a phone open a local HTML site sent as a file or zip?

### Takeaway
Not reliably. On iOS, Files/Quick Look previews HTML without running JavaScript, and current iOS versions cannot open a local HTML file in Safari. On Android, Chrome often cannot load relative images from local storage (content:// URIs). A zip of a multi-file site with JS, audio and WebGL is very likely to break on the recipient's phone. A single self-contained HTML file is somewhat more robust, but on iOS it still opens in Quick Look with no JS. A hosted HTTPS URL is the only reliably working option for this kind of site.

### Cited Findings
- iOS: a user on Apple Community reports that "you can no longer open an HTML file directly with Safari (or Firefox) in iOS 18.5", that Quick Look is "as close as you can get", and that Quick Look "will not run JavaScript" — [Apple Community thread](https://discussions.apple.com/thread/256102223)
- iOS 26.3 test (vendor guide): the Files app's Quick Look preview loaded no https:// images, Google Fonts or Tailwind. Relative files (style.css, images, scripts) are separate files and don't travel with a lone HTML file. The guide recommends opening in a real browser or HTML-viewer app, not a preview, or inlining everything into one self-contained file — [Convika guide](https://convika.com/guides/html-file-missing-images-and-styles/)
- The same guide says zipping keeps the page and neighbouring files together, but its successful zip test was on a Mac. Nothing confirms that iPhone Quick Look renders a zipped page with relative assets — [Convika guide](https://convika.com/guides/html-file-missing-images-and-styles/)
- An older report (iOS 14) says local HTML in Safari stopped working even then — [MPU Talk forum](https://talk.macpowerusers.com/t/issue-showing-a-local-html-file-in-safari-ios-14/19778)
- Android: community reports say a simple HTML page with JPGs stopped loading its images from local storage after Android/Chrome updates, also in Brave. Android browsers restrict local file access. Suggested workarounds are serving the folder over HTTP or embedding images as Base64 data URIs — [SitePoint forum](https://www.sitepoint.com/community/t/simple-html-page-with-jpgs-will-no-longer-load-on-android-from-local-storage-previously-loaded-fine/488728)
- Android rewrites opened files to content:// URIs, so relative image paths no longer resolve. Images loaded when the zip was extracted with a file-manager app and opened in Chrome, but failed with the default viewer — [GrapheneOS forum](https://discuss.grapheneos.org/d/21360-local-html-media-error); [TiddlyWiki group](https://groups.google.com/g/tiddlywiki/c/s6rc2cL3xHk/m/YEZzLjtOBAAJ)

### Inferences
- For a site with a bundled JS file, WebGL and an MP3, the recipient would need to unzip it, find a browser that opens file:// with relative assets, and hope JS runs. That is a poor experience for a gift, and on iOS it effectively fails because Quick Look runs no JS.
- A single self-contained HTML file (CSS, JS, images and audio inlined as data: URIs) fixes the relative-path problem on Android and in desktop browsers. On iOS it still lands in Quick Look with no JS, so JS-driven features won't run.
- Base64 adds about 33% (4 characters per 3 bytes). An 8 MB site would become roughly 10.7 MB of HTML that has to be parsed as one document, and decoded images still use full bitmap memory (background knowledge, not re-verified this session; see [MDN Base64 glossary](https://developer.mozilla.org/en-US/docs/Glossary/Base64)). It is also a poor fit for messengers: WhatsApp/Telegram send it as a document attachment, not a link.
- WebGL and `<audio>` behave the same in a hosted page as anywhere else, but browsers require a user gesture (a tap) before audio plays with sound. Plan a "tap to begin" screen whatever the delivery method (background knowledge, not re-verified this session; WebKit's autoplay policy: [webkit.org/blog/6784](https://webkit.org/blog/6784/new-video-policies-for-ios/)).
- Recommendation: host it and send a link. Keep a self-contained HTML file only as a backup keepsake, for example for a laptop.

### Gaps
- I found no official Apple or Google documentation on how Files/Quick Look or Chrome Android handle relative paths, data-URI size limits, or memory ceilings for large single-file HTML. Evidence is forum and vendor tests only.
- I found no measured per-tab memory limits for iOS Safari or Chrome Android with about 10 MB of inlined base64. Test on real devices.

---

## 2. Free static hosting options (as of late 2026)

### Takeaway
Every major host gives free HTTPS on a subdomain and easily handles an 8 MB site. The real difference is access control. On free tiers only Cloudflare (Pages plus Cloudflare Access email one-time PIN, free for up to 50 users) offers real per-person gating. Netlify and Vercel charge for password protection. GitHub Pages sites are always public on free and Pro plans. The practical free approach is an unguessable URL plus noindex, or Cloudflare Pages plus Access if a real gate is wanted.

### Cited Findings

**GitHub Pages**
- Limits: source repo recommended ≤1 GB; published site ≤1 GB; soft bandwidth limit of 100 GB/month; soft limit of 10 builds/hour; 10-minute deploy timeout; HTTP 429 rate limiting possible. Not to be used "for sensitive transactions like sending passwords or credit card numbers" — [GitHub Docs: Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- Pages is available from public repos on GitHub Free, and from public and private repos on Pro/Team/Enterprise. Privately published (access-controlled) Pages sites require an organization on GitHub Enterprise Cloud. Access is then limited to people with read access to the repo — [GitHub Docs: About privately published Pages sites](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites); [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)
- Visitor IP addresses are logged and stored for security purposes — [GitHub Docs: About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)

**Netlify** (pricing page read 2026-12-04; docs last updated 2026-10-07)
- Credit-based plans: Free "$0 forever" with a 300-credit limit; bandwidth costs 20 credits/GB; production deploys cost 15 credits each; Personal $9/mo; Pro $20/mo; Enterprise custom. The Free plan lists "Private by default until you publish" — [Netlify pricing](https://www.netlify.com/pricing/)
- "Password protection isn't available on Credit-based Free and Personal plans. To restrict who can view a project on these plans, make it private instead" (private means visible only to the Team Owner). Basic site-wide password is on Pro, set through Project visibility settings on credit-based Pro. Team login protection is on Enterprise — [Netlify Docs: Password protection](https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/)
- Cost implication: 300 credits ÷ 20 credits/GB ≈ 15 GB of bandwidth, minus 15 credits per production deploy. That is plenty for an 8 MB site viewed a few dozen times, but each redeploy uses credits (computed from the [pricing page](https://www.netlify.com/pricing/))
- Netlify Drop: drag and drop a folder, live instantly, no account needed. An unclaimed project URL is protected by a temporary password until claimed, and unclaimed sites "are deleted within an hour". An older Netlify history post cites a 24-hour window, which looks outdated. Netlify advises deploys under 50 MB, and individual files over 10 MB may stall — [Netlify Docs: Get started with Drop](https://docs.netlify.com/start/get-started-with-drop/); [Vercel KB: Vercel Drop vs Netlify Drop (updated 2026-09-16)](https://vercel.com/kb/guide/vercel-drop-vs-netlify-drop); [Netlify blog: thirteen years of Netlify Drop](https://www.netlify.com/blog/thirteen-years-of-netlify-drop); [Netlify Drop refresh changelog 2026-07-27](https://www.netlify.com/changelog/2026-07-27-netlify-drop-refresh)

**Vercel** (docs last updated 2026-09-15)
- Password Protection: "Not available on Hobby". Pro costs $20/month per protected project; Enterprise includes it — [Vercel Docs: Deployment Protection](https://vercel.com/docs/deployment-protection)
- "All Deployments" protection scope (including the production domain) "is available on all plans". With Vercel Authentication, only Vercel users with suitable access rights can open the site, so the recipient would need a Vercel account and team access. Not suitable for a gift — [Vercel Docs: Deployment Protection](https://vercel.com/docs/deployment-protection)
- Vercel Drop requires an account (choose team and project name). The site goes live at a vercel.app URL — [Vercel KB](https://vercel.com/kb/guide/vercel-drop-vs-netlify-drop)

**Cloudflare Pages / Cloudflare Drop / Cloudflare Access**
- Pages Free: up to 20,000 files per site; 25 MiB maximum per file; 500 builds/month, 1 at a time; 100 custom domains per project; 100 projects per account — [Cloudflare Docs: Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- Cloudflare Drop (changelog 2026-07-08): "deploy a static site to Cloudflare without requiring a Cloudflare account to get started". Upload a folder or zip; the preview URL "stays live for 1 hour" unless claimed — [Cloudflare changelog](https://developers.cloudflare.com/changelog/post/2026-07-08-cloudflare-drag-and-drop/)
- Cloudflare Access (Zero Trust) free plan covers up to 50 users. This comes from Cloudflare's own 2020 blog post plus later third-party guides. The current official plans page I fetched didn't state the seat number — [Cloudflare blog: Teams plans](https://blog.cloudflare.com/teams-plans); [DEV: Password protection for Cloudflare Pages](https://dev.to/charca/password-protection-for-cloudflare-pages-8ma)
- One-time PIN login: an email allowed by an Access policy receives a PIN that expires 10 minutes after the request and is single-use. Cloudflare only sends the email if a policy allows that address — [Cloudflare Docs: One-time PIN](https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/)
- A May 2026 blog warns that Cloudflare Pages preview URLs (per-deployment *.pages.dev subdomains) "stay forever" unless locked with Access. Old deployments stay reachable at their unique hashed URLs — [israynotarray blog 2026-05-13](https://israynotarray.com/en/misc/2026/05/13/cloudflare-pages-preview-urls-stay-forever-lock-with-access/)

**Neocities**
- Free: 1 GB storage, 200 GB/month bandwidth, *.neocities.org subdomain. Custom domains need Supporter at $5/mo. Free accounts are limited to certain file types (HTML, CSS, JS, Markdown, XML, text, fonts, images). Sources are secondary; check whether MP3 is allowed on free — [Wikipedia: Neocities](https://en.wikipedia.org/wiki/Neocities); [agentdeals.dev Neocities free tier 2026](https://agentdeals.dev/vendor/neocities)
- Neocities is a public community with site listings and profiles, so it fits a private gift poorly (inference from its community model; see Wikipedia above).

### Inferences
- Easiest path for a non-expert: Netlify Drop or Cloudflare Drop (drag a folder or zip in a browser), then claim the site with a free account so it outlives the 1-hour window. Cloudflare Pages Free plus Access (email OTP) is the only free route found with real per-recipient gating. Setup is moderately technical (Zero Trust dashboard; create an Access application on the custom or pages.dev hostname).
- Free alternative to a host-level password: a client-side "passphrase" screen in JS is cosmetic only, because the photos and letter are still fetchable by URL. Real protection with static files needs encrypted assets decrypted in the browser (e.g., a StatiCrypt-style approach) or a host-level gate. I did not research StatiCrypt in this session.
- Taking it down: delete the project or site on the host (Netlify/Vercel/Cloudflare dashboards) or delete the repo or disable Pages on GitHub. On Cloudflare Pages, older per-deployment preview URLs persist until the deployments or project are deleted (see the israynotarray post). Messenger previews already generated (section 3) and any cached copies are outside the sender's control.
- Surge.sh: no reliable 2025-2026 source on its free tier, password or auth features, or current status was found this session (see Gaps).
- Firebase Hosting: not researched this session (see Gaps).
- HTTPS by default: all hosts above serve *.github.io / *.netlify.app / *.vercel.app / *.pages.dev over HTTPS (background knowledge, not re-verified this session).

### Gaps
- Surge.sh and Firebase Hosting free-tier details for 2025-2026 were not verified (tool-call budget).
- Cloudflare Access free-plan seat count (50) isn't confirmed on a current official Cloudflare pricing page; only the 2020 Cloudflare blog and secondary sources were found.
- Netlify: the docs don't say whether legacy (non-credit) Free accounts still have password protection.
- Exact Netlify Drop and Cloudflare Drop size limits weren't stated (Netlify only advises <50 MB total and <10 MB per file).

---

## 3. Privacy: indexing, link unfurling, previews

### Takeaway
Search engines won't find an unlinked site unless the URL leaks, but add `<meta name="robots" content="noindex, nofollow">` (and/or an `X-Robots-Tag` header) anyway. WhatsApp, iMessage and Signal build previews on the sender's device, so the page is fetched by the sender's phone. Instagram and Facebook Messenger DMs fetch on Meta servers and, as of 2020 testing, downloaded entire images or videos of any size. Use a deliberately neutral og:image (not a private photo), or omit og:image, so no private photo ends up in previews.

### Cited Findings
- Mysk research (2020-10-25, updated 2021-02-05): previews are generated by the sender in iMessage, WhatsApp, Signal (if enabled) and Viber. They are generated by a server in Instagram DMs ("The servers will download anything no matter the size"; Facebook called this "working as intended"), Facebook Messenger ("Downloads entire files if it's a picture or a video"), Discord (up to 15 MB), LINE (20 MB), LinkedIn (50 MB), Slack (50 MB, cached about 30 min), Twitter DMs (25 MB, retention undisclosed), Zoom (30 MB). Threema, TikTok and WeChat generated no preview. Telegram was not covered — [Mysk blog](https://www.mysk.blog/2020/10/25/link-previews/)
- WhatsApp says it "crawls the web page via an HTTP GET request" "on behalf of the sender", with User-Agent `WhatsApp/2.x.x.x A|I|N`. Previews are best-effort — [WhatsApp Business Platform: Link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)
- Coverage disagreed on iMessage: a 2020 report says previews are created on the sender's device and sent as an attachment, while an earlier (≈2016) finding said the recipient device fetched them, leaking IP and device details. The Mysk 2020 test classifies iMessage as sender-side — [9to5Mac 2020](https://9to5mac.com/2020/10/26/researchers-demonstrate-how-link-previews-in-apps-can-expose-data-from-users/); [SecurityWeek](https://www.securityweek.com/imessage-url-preview-exposes-user-data); [Mysk blog](https://www.mysk.blog/2020/10/25/link-previews/)

### Inferences
- Because WhatsApp and iMessage previews are made on the sender's phone and travel inside the end-to-end-encrypted message, the og:image shown is whatever the sender's phone fetched. Whatever og:image is set will appear in the chat thread (and in notification previews), visible to anyone glancing at the recipient's phone. Choose a tasteful non-identifying image (e.g., a flower or a "Happy Birthday" card graphic) or omit og:image.
- If sent via Instagram DM, Meta servers fetch the URL (and possibly linked media). Prefer WhatsApp, iMessage or Signal for delivery.
- Telegram builds previews server-side and caches them (background knowledge, not re-verified this session). Updating og tags later may not refresh an already-cached preview there.
- Indexing: a noindex meta tag only works if crawlers can fetch the page. Don't also block the page in robots.txt, or Google can't see the noindex (background knowledge, not re-verified this session; see [Google Search Central: Block indexing](https://developers.google.com/search/docs/crawling-indexing/block-indexing)). Use a non-obvious slug or subdomain and don't link it publicly.
- Images in the page are still publicly fetchable by direct URL on any non-gated host. Only Access or password gating actually prevents that.

### Gaps
- No current (2025-2026) primary source was found confirming iMessage's and Telegram's present preview-fetch architecture or retention. The best evidence is the 2020 Mysk study.
- No official data was found on how long WhatsApp/Meta cache crawled previews.

---

## 4. Open Graph / link-preview best practices

### Takeaway
Use og:title, og:description, og:url and an absolute-URL og:image that is ≥300 px wide, under 300 KB to be safe (WhatsApp officially says <600 KB) and roughly 1.91:1 (1200×630) or square. Put all tags early in `<head>`.

### Cited Findings
- WhatsApp: og:title, og:description and og:url "must be inside the `<head>` tag. They should not be empty". The `<head>` markup "must appear within the first 300KB of the HTML". og:image must be an absolute URL, "under 600KB", ≥300 px wide, with aspect ratio ≤4:1. The title shows in bold, max 2 lines; the description shows in 1-2 lines ("80 characters will suffice"); URLs should be undecorated (no tracking params). If no preview appears within about 10 seconds of composing, recheck — [WhatsApp Business Platform: Link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)
- Community reports conflict with the official limit: several say WhatsApp drops images over about 300 KB, and shrinking below 300 KB fixed previews — [Shopify Community](https://community.shopify.com/t/image-missing-for-product-and-collection-links-shared-on-social-media-dawn-v11/291114); [Branch help](https://help.branch.io/faq/docs/why-are-some-quick-link-thumbnails-not-shown-in-whatsapp)
- Apple's tech note on rich previews in Messages (TN3156 "Create rich previews for Messages") exists, but its body could not be retrieved in this session (the legacy TN2444 URL now resolves to a page titled "Create rich previews for Messages") — [Apple tech note (legacy TN2444 URL)](https://developer.apple.com/library/archive/technotes/tn2444/_index.html)

### Inferences
- Practical recipe: a 1200×630 JPEG (or WebP, though JPEG/PNG is the safest for crawlers) of about 100-250 KB, plus `og:type=website`, `og:title` (short, warm, no names if privacy matters), `og:description` (≤80 chars), `og:url` (canonical, no params) and `og:image:width/height`. Inline a single bundled JS file at the end of body, not before the meta tags, so the head stays well within the first 300 KB.
- WebGL, audio and JS don't affect previews. Crawlers read only static head tags, so OG tags must be in the static HTML, not injected by JS.

### Gaps
- iMessage-specific sizing guidance (Apple TN3156) couldn't be fetched. It is commonly cited that iMessage uses og:image or the apple-touch-icon and the og:title, but this is not verified here.

---

## 5. Offline / PWA keepsake

### Takeaway
A web app manifest plus apple-touch-icon is cheap and worthwhile, so "Add to Home Screen" gives a nice icon and full-screen launch. A service worker that precaches the ~8 MB is optional. It enables offline viewing and on iOS is mostly useful only if the recipient actually adds the site to the Home Screen, because Safari-tab storage can be evicted after 7 days of no use. The site still disappears if the host takes it down unless cached. Offer a downloadable keepsake (e.g., a PDF of the letter and photos) for real permanence.

### Cited Findings
- Safari deletes a site's script-writable storage, including service worker caches, after 7 days without a visit. Home Screen web apps are exempt — [MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios); [swoff docs: iOS Safari limitations](https://swoff.netlify.app/docs/concepts/ios-safari-limitations)
- Storage quota claims conflict: up to 60% of disk for a Home Screen app under WebKit's 2023 storage policy (MobiLoud) versus 50 MB (MagicBell). An Apple Developer Forums thread notes there is no Apple documentation on the 7-day rule for Home Screen apps — [MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios); [MagicBell](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide); [Apple Developer Forums 710157](https://developer.apple.com/forums/thread/710157)
- iOS 26: sites added to the Home Screen open as web apps by default. A forum post complains that installing now takes at least five taps — [MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios); [Apple Developer Forums 801602](https://developer.apple.com/forums/thread/801602)
- Home Screen apps have storage isolated from Safari. Push requires Home Screen install. Background Sync is not supported — [Tigren](https://www.tigren.com/?p=80784); [MobiLoud](https://www.mobiloud.com/blog/progressive-web-apps-ios)
- Maintained compatibility notes: [firt.dev iOS PWA compatibility](https://firt.dev/notes/pwa-ios/)

### Inferences
- For an 8 MB site, precaching everything in a service worker is within the WebKit quota under either quota claim (50 MB or much larger).
- If the site is gated by Cloudflare Access, a service worker and offline launch can conflict with Access session expiry (the Access cookie expires; the SW can still serve cached files offline). Test this.
- Most value for least effort: manifest.json (name, icons 192/512, display: standalone, theme_color) plus `<link rel="apple-touch-icon">` plus a simple cache-first service worker, and a short "Add to Home Screen to keep this" hint. An iOS user must use Share → Add to Home Screen; there is no install prompt (background knowledge).

### Gaps
- No primary WebKit source was fetched for 2025-2026 quota or eviction specifics. Secondary sources conflict.

---

## 6. Image and audio optimization for mobile

### Takeaway
WebP is fine for all current phones, and AVIF (iOS Safari 16+, Chrome Android, Samsung Internet 14+, ~96.7% global support) can cut a further 20-50%. Serve AVIF with a WebP fallback via `<picture>`. Give the first or hero image `fetchpriority="high"` and never lazy-load it. Lazy-load everything below the fold, size images with srcset/sizes for about 400-1200 px phone widths, and keep the MP3 at about 96-128 kbps with `preload="none"` or `"metadata"`, started on the user's tap. Target an initial load under about 1-1.5 MB and lazy-load the rest of the 8 MB.

### Cited Findings
- AVIF support: Safari iOS 16.0+ supported (16.0-27.1 listed as supported; iOS ≤15.8 not supported); Chrome for Android supported; Samsung Internet 14.0+; global usage 96.71%. Partial support is noted only for desktop Safari 16.1-16.3 — [caniuse: AVIF](https://caniuse.com/avif)
- Fetch Priority: `fetchpriority="high"` on the LCP image lets it "start at 'High' immediately". Google Flights LCP improved from 2.6 s to 1.9 s. Preload is still needed for CSS-background LCP images (add fetchpriority to the preload). It is a hint and browsers may override it. Support: Chrome/Edge 102, Firefox 132, Safari 17.2 — [web.dev: Fetch Priority](https://web.dev/articles/fetch-priority)
- web.dev suggests lowering priority (rather than lazy-loading) for carousel images that aren't immediately visible, and lazy-loading below-the-fold content — [web.dev: Fetch Priority](https://web.dev/articles/fetch-priority)

### Inferences
- Do not put `loading="lazy"` on the first visible photo. Use `loading="lazy"` plus `decoding="async"` on later gallery images. Always set width/height (or CSS aspect-ratio) to avoid layout shift (background knowledge: [MDN img loading](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#loading), [web.dev browser-level lazy loading](https://web.dev/articles/browser-level-image-lazy-loading); not re-fetched this session).
- Phone sizing: most phones are 360-430 CSS px wide at DPR 2-3, so ~800-1200 px wide images are plenty for full-width photos. Offer `srcset` widths of 480/800/1200 with `sizes="100vw"` (or the actual layout width). WebP at quality ~75-80 for a 1200 px photo is typically about 100-250 KB; AVIF at an equivalent visual quality is often smaller. Verify with your own encodes.
- WebP has been supported in iOS Safari since 14 (background knowledge, not re-verified; [caniuse webp](https://caniuse.com/webp)), so the existing WebP assets already work everywhere relevant. AVIF is an optional extra saving.
- Audio: a 3-4 minute MP3 at 128 kbps is about 3-4 MB, and at 96 kbps about 2.2-3 MB. Mono 64-96 kbps is fine for phone speakers. AAC/M4A or Opus give better quality per bit (Opus in Safari has had partial or limited history; MP3/AAC is the safest). Use `<audio preload="none">` or `"metadata"` and start playback inside the tap handler, since mobile autoplay with sound is blocked and iOS has historically ignored preload hints to save data (background knowledge, not re-verified this session; [MDN audio element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)).
- Budget: keep HTML + CSS + JS + hero image + fonts under about 1 MB for the first screen on a mobile connection. Defer the MP3 and gallery images. Self-host fonts with `font-display: swap` and preload only the one hero font if needed. Compress JS (hosts serve gzip/brotli automatically).
- Hosting all assets on the same origin (one host) avoids extra DNS/TLS round trips and keeps cross-origin data URIs and file paths simple.

### Gaps
- No 2025-2026 primary source was fetched for an official mobile page-weight budget. HTTP Archive median mobile page weight (about 2+ MB) wasn't verified this session.
- iOS `<audio preload>` behaviour in iOS 18/26 was not verified against a current WebKit source.
