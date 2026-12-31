# Changelog

Dated record of shipped work on this portfolio site. Newest first.

## 2026-12-30
- JJK portrait size: the JS-inserted JJK portrait now carries its real 1164x1200 size, matching the static anime portrait beside it (commit 730c903)
- Post links on phones: long post links no longer overflow small screens (commit 06c9bad)
- 404 feed link: the 404 page now carries the blog RSS autodiscovery link like every content page (commit 76cadf1)
- llms.txt: blog posts are listed newest first, matching the blog index order (commit abb1ff4)

## 2026-12-29
- Sitemap dates: all 15 lastmods moved to 2026-12-29 after the day's changes (commit 93d2238)
- Email field: phones no longer autocorrect the contact email field (commit 3ab8738)
- Code blocks: blog post code blocks are labelled for assistive tech (commit c240b90)
- Focus clearance: keyboard-focused content now stays clear of the fixed pill nav (commit ec063c0)

## 2026-12-28
- Petal canvas guard: anime petals are skipped when the canvas has no 2d context, instead of throwing and blocking every later retry (commit 6fae872)
- Forced-colors focus: focused contact fields get a Highlight outline in Windows High Contrast, where their box-shadow ring is dropped (commit 7274cff)
- Privacy list fix: the unclosed nested list on the privacy page is now one valid list (commit bba017e)
- Anime kicker default: the static kicker text now matches the JJK default instead of flashing the One Piece text (commit 3b4d24d)

## 2026-12-27
- Print themes: printing from dark or anime mode now produces a readable page. The print stylesheet hid the fixed chrome but kept the active palette, and printers drop backgrounds by default, so those pages printed near-white ink, white-on-black label boxes and the transparent-outline hero heading on white paper; `assets/css/main.css` forces the light palette for dark, a new print block in `assets/css/anime.css` does the same for anime/JJK (it has to live there, since anime.css loads after main.css and would win), anime-only decoration and the illustration overlays are dropped so the real portrait prints, the primary button no longer prints as invisible light text without its fill, the decorative skills ticker is hidden, and hero/page-head top padding drops from 150px to 24px like article-head already did. Cache-bust bumped to `20261227a` across all 48 references and the README version note updated (commit 6b443c8)
- Pre-paint theme fallback: the inline head script on all 16 pages now gives each localStorage read its own try. The saved-theme read, the OS colour-scheme fallback and the theme-color update shared one try, so where localStorage access throws (blocked cookies, some private modes) the script died and dark-OS visitors got the light default until main.js ran, the flash the script exists to prevent; a throwing sub-mode read now defaults to `jjk` instead of skipping the theme-color update (commit 2eeaec1)
- Blog RSS feed: new `feed.xml` lists all 7 posts in blog-index order with each post's own headline, structured-data description, section and published date, and all 15 content pages carry the autodiscovery link; the blog previously had no way to subscribe. README structure and file counts (20 root files, 53 tracked) and the llms.txt site map updated (commit 3b7bdcf)
- sitemap.xml: all 15 lastmods moved to 2026-12-27, since every listed page changed today (cache-bust, pre-paint script and feed autodiscovery link)
- Re-verified: node --check passes on main.js, stubbed tests of the inline script pass (throwing storage follows the OS scheme both ways, saved anime/onepiece preserved, throwing sub-mode read lands on jjk, invalid saved value and saved light unaffected) with all 16 copies identical, main.css and anime.css braces balance, feed.xml parses with item order matching blog.html and every autodiscovery href resolving, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261227a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-26
- Reduced motion in CSS: `assets/css/main.css` gained a late `prefers-reduced-motion` block and `assets/css/anime.css` extended its late block. The main block only stopped reveal, the ticker, the pulse dot and the mode-tab beacon, so the pill nav still slid away on scroll, cards/buttons/social icons still lifted on hover, the theme icon still morphed with a spring and the post-row arrow still slid diagonally; anime hover lifts (higher specificity) and the entry-transition flash/burst animations are cancelled in anime.css, while state-carrying transforms (nav centring, tooltip position, theme-icon poses, portrait resting tilt) are kept. Cache-bust bumped to `20261226a` across all 48 references and the README version note updated (commit 1b4081a)
- Reduced motion mid-entry: `assets/js/main.js` now cancels the anime entry transition if `prefers-reduced-motion` turns on while it is playing. The setting was only checked at click time, so enabling it during the 1.35s transition left the flash/burst overlay playing out; the overlay and its timers are now dropped at once and the already-chosen anime theme applies instantly if it had not flipped yet, with no petal canvas started (commit abc8df2)
- Policy dates: the "Last updated" dates on `privacy.html` and `terms.html` are now `<time datetime="2026-10-06">` elements; they were plain text with no machine-readable value, the same gap the Dec 14 pass fixed for blog/post dates but missed on these two pages. Visible wording unchanged (commit 9cea857)
- sitemap.xml: all 15 lastmods moved to 2026-12-26, since every listed page changed today (cache-bust; privacy and terms also gained the time elements)
- Re-verified: node --check passes on main.js plus stubbed DOM tests (mid-entry reduced-motion flip removes the overlay, clears its timers and lands in anime with no petals; post-flip fade overlay also removed; normal entry unaffected), main.css and anime.css braces balance, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261226a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-25
- Post navigation chain: the newer/older links at the foot of the posts now match the blog index order. The three Oct 6 posts pointed at each other in a cycle (CORS claimed JWT was newer while JWT claimed CORS was newer, and MySQL skipped JWT entirely), and the ESP32 post offered only "All posts" instead of its newer MySQL neighbour, so following "Older" from the newest post never reached ESP32; CORS is now the newest end of the chain (commit 31a4dbe)
- Petal resize: `assets/js/main.js` now clamps live anime petals into the new viewport bounds when the window resizes. The canvas resized but petals kept their old coordinates, and only the vertical axis recycles, so shrinking the window or rotating a phone stranded petals beyond the right edge, invisible, thinning the field until each one cycled. Cache-bust bumped to `20261225a` across all 48 references and the README version note updated (commit 935a373)
- Contact form zoom: the name, email and message fields in `assets/css/main.css` are now 16px instead of 15px. iOS Safari auto-zooms the page when a focused field's text is under 16px, so tapping any field jolted the layout and left the page zoomed after sending (commit 30c6eb4)
- sitemap.xml: all 15 lastmods moved to 2026-12-25, since every listed page changed today (cache-bust; three posts also gained the navigation-chain fix)
- Re-verified: the post newer/older chain matches blog.html order for all 7 posts, node --check passes on main.js plus a stubbed boot-in-anime test (42 petals drawn inside a 1000x800 to 300x200 shrink), main.css and anime.css braces balance, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261225a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-24
- Cross-tab sub-mode removal: `assets/js/main.js` now resets the anime sub-mode to the `jjk` default when another tab removes only the `ss-anime-sub-v2` key. The Dec 23 clear handling covered `localStorage.clear()` and a removed `ss-theme`, but a removed sub-mode reported a null `newValue` that matched neither sub-mode, so an open anime tab stayed on One Piece while a fresh visit would default to JJK; the sub-tabs and kicker now sync and petals restart like any sub-mode change. Cache-bust bumped to `20261224a` across all 48 references and the README version note updated (commit 2260266)
- Print chrome: the print stylesheet in `assets/css/main.css` now hides the whole fixed `.mode-cluster` (and the anime entry-transition overlay), not just its `.anime-sub` half. The Dec 18 print pass left the vertical anime bookmark tab floating over every printed page on all 15 pages that carry it, and printing during the 1.35s entry transition would have covered the page with its dark burst (commit 8513b36)
- Forced-colors active states: `assets/css/main.css` now outlines the current pill-nav item, the active anime bookmark tab and the selected sub-mode tab with `Highlight` under `@media (forced-colors: active)`. Windows High Contrast discards the background fills that mark those states, leaving them visually identical to their inactive neighbours; `aria-current`/`aria-pressed` already carried the state for assistive tech (commit b8b3563)
- sitemap.xml: all 15 lastmods moved to 2026-12-24, since every listed page changed today (cache-bust)
- Re-verified: node --check passes on main.js plus stubbed storage-event tests (sub-mode removal resets onepiece to jjk with sub-tabs and kicker synced, onepiece sync and bleach migration unaffected, invalid values ignored, theme sync unaffected), main.css and anime.css braces balance, the print block hides .mode-cluster and .anime-transition, the forced-colors block is present once, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261224a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-23
- Cross-tab clear: `assets/js/main.js` now handles a null storage-event key, which is what `localStorage.clear()` in another tab reports. The Dec 21 cross-tab sync handled a removed `ss-theme` key, but a full clear left an open tab in its anime theme and One Piece sub-mode after both saved choices were wiped; a null key now cancels any pending anime entry, resets the sub-mode to the `jjk` default and falls back to the OS colour scheme, matching a fresh visit. Cache-bust bumped to `20261223a` across all 48 references and the README version note updated (commit 78a3564)
- Ad rows: the 8 `post-row-ad` containers (blog index plus 7 posts) no longer carry `aria-hidden="true"`. A filled AdSense unit is interactive and keyboard-focusable, so focus could land inside a subtree screen readers are told to ignore; the ads now announce themselves normally (commit 39fe459)
- Anime kicker language: the home-page anime kicker now wraps its Japanese half in a `lang="ja"` span, in both the static markup and the JS that rewrites it per sub-mode. The Dec 21 pass tagged the 13 `jp-sub` heading spans but missed the kicker, whose Japanese episode title inherited `lang="en"` (commit 6fad24d)
- sitemap.xml: all 15 lastmods moved to 2026-12-23, since every listed page changed today (cache-bust; blog and posts also gained the ad-row update, index the kicker language span)
- Re-verified: node --check passes on main.js plus stubbed tests (storage clear resets anime/onepiece to light/jjk and to dark under a dark OS, normal theme sync unaffected, kicker renders the lang="ja" span for both sub-modes), no ad row carries aria-hidden, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261223a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-22
- Anime entry race: `assets/js/main.js` now tracks and can cancel a pending anime-mode entry transition. The transition applied the anime theme 200ms after the click, so a rapid second click on the anime button, a theme-toggle click, or a theme choice made in another tab was overridden when the pending timer fired, and repeated clicks stacked transition overlays; a second anime click during entry now counts as toggle-off. Cache-bust bumped to `20261222a` across all 48 references and the README version note updated (commit 71d83ec)
- Decorative portraits: the aria-hidden anime illustration on `index.html` and `about.html` and the JS-inserted JJK portrait now carry an empty `alt`; they are duplicates of the labelled main portrait but carried meaningful alt text, which assistive tech may still announce despite `aria-hidden` (commit 39268f9)
- ProfilePage and Blog structured data: the home and about ProfilePage JSON-LD nodes now carry `description` and `inLanguage`, and the blog index Blog node now carries `description`, each reusing the exact text the page already declares in its meta description; they were the only top-level structured-data nodes without a description (commit df50293)
- sitemap.xml: all 15 lastmods moved to 2026-12-22, since every listed page changed today (cache-bust; index, about and blog also gained the portrait-alt and JSON-LD updates)
- Re-verified: node --check passes on main.js plus stubbed click/storage tests (rapid anime double-click stays light with the overlay removed, single click enters anime, theme toggle during entry wins, cross-tab choice cancels a pending entry), both decorative portraits carry empty alt with the main portrait alt intact, each new JSON-LD description matches its page's meta description, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261222a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-21
- Cross-tab theme sync: `assets/js/main.js` now listens for `storage` events, so a theme or anime sub-mode chosen in one tab applies immediately in other open tabs instead of waiting for a reload. Entering anime mode from another tab preserves the light/dark theme it exits back to, a saved `bleach` sub-mode maps to `jjk`, and a cleared saved theme falls back to the OS scheme. Cache-bust bumped to `20261221a` across all 48 references and the README version note updated (commit b242035)
- Japanese subtitles: all 13 `jp-sub` spans across the 8 section pages now carry `lang="ja"`; the Japanese heading text (visible in anime mode) inherited `lang="en"`, so screen readers would pronounce it with an English voice (commit b1fc238)
- WebPage structured data: the 5 section pages (contact, privacy, projects, terms, work) now carry `description` and `inLanguage` in their WebPage JSON-LD, reusing each page's exact meta description; they previously declared only name, url and about while the blog, posts and home page already declared both fields (commit 5f44793)
- sitemap.xml: all 15 lastmods moved to 2026-12-21, since every listed page changed today (cache-bust; section pages also gained the lang and JSON-LD updates)
- Re-verified: node --check passes on main.js plus stubbed storage-event tests (dark applies, invalid values ignored, sub-mode syncs, cleared theme falls back to the OS scheme, unrelated keys ignored), all 13 jp-sub spans carry lang="ja" with none left bare, each WebPage description matches its page's meta description, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261221a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-19
- Anime reduced motion: `assets/css/anime.css` gained late `prefers-reduced-motion` overrides at the end of the file. The existing reduced-motion block sits before the portrait section, so the equal-or-higher-specificity float, ken-burns, shine-sweep, aura and JJK-art animations defined after it won the cascade and kept animating for reduced-motion visitors; the late rules stop them and pin the anime/JJK portraits visible (they start at opacity 0 and relied on the fade-in animation to appear). Cache-bust bumped to `20261219a` across all 48 references and the README version note updated (commit a07dd92)
- Code blocks: all 23 `<pre>` blocks across the 7 posts now carry `tabindex="0"` and `assets/css/main.css` gives them the same `:focus-visible` outline as links and buttons. The blocks scroll horizontally (`overflow-x: auto`, lines up to 83 characters) but none was focusable, so keyboard-only readers could not scroll the clipped code at all (commit 19e8d7a)
- Live OS theme: `assets/js/main.js` now listens for `prefers-color-scheme` changes and applies the new light/dark scheme for visitors who never saved a theme choice (scheduled OS dark mode previously left the site in the old scheme until reload). A saved light/dark always wins, and in anime mode only the theme it exits back to is updated (commit 7c285af)
- sitemap.xml: all 15 lastmods moved to 2026-12-19, since every listed page changed today (cache-bust; posts also gained the code-block tabindex)
- Re-verified: node --check passes on main.js plus stubbed listener tests (unsaved follows OS both ways, saved dark wins, anime is not kicked out), main.css and anime.css braces balance, the late reduced-motion block sits after the JJK-art rule it overrides, all 23 pre blocks carry tabindex 0 with none left bare, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261219a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-18
- Read times: the four shorter posts (ESP32, book marketplace, poetry platform, REST API best practices; article bodies 699-753 words) now say 4 min read in their headers, matching what `blog.html` already listed for them; every post header previously claimed 5 min regardless of length, while the three 864-944 word posts keep 5 min in both places (commit 9859caf)
- Reduced motion: `assets/js/main.js` now listens for `prefers-reduced-motion` changes mid-session instead of reading the setting once at load, so enabling it while the anime petal canvas is running stops the animation immediately and disabling it resumes petals in anime mode. Cache-bust bumped to `20261218a` across all 48 references and the README version note updated (commit 27d2b2e)
- Print stylesheet: `assets/css/main.css` gained an `@media print` block hiding the fixed pill nav, skip link, anime sub-tabs, petal canvas and ad rows, forcing `.reveal` content visible (below-the-fold sections were still opacity 0 because printing never scrolls them into view), and dropping the 150px article-head offset that only clears the fixed nav (commit 9133b53)
- sitemap.xml: all 15 lastmods moved to 2026-12-18, since every listed page changed today (cache-bust)
- Re-verified: post-header read times match blog.html for all 7 posts, node --check passes on main.js, main.css braces balance with exactly one @media print block, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261218a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-17
- Keyboard nav visibility: `assets/css/main.css` now reveals the pill nav under `:focus-within` while it carries `.nav-hidden`. `main.js` hides the nav on scroll down with opacity 0 and pointer-events none, but its links and toggle buttons stay in the tab order, so keyboard users tabbed through invisible off-screen controls. Cache-bust bumped to `20261217a` across all 48 references and the README version note updated (commit 715543c)
- Decorative icons: the 273 inline SVG icons that lacked it now carry `aria-hidden="true"` and `focusable="false"` across the 16 content pages; only the 30 anime-mode icons had aria-hidden before, even though every icon sits beside a text label or inside an aria-labelled button and none carries a title (commit a9b94ec)
- Post descriptions in structured data: all 7 posts now carry `description` in their BlogPosting JSON-LD, reusing the exact text each post already declares in its meta description; the structured data previously carried headline, dates, author and section but no description (commit 84de36c)
- sitemap.xml: all 15 lastmods moved to 2026-12-17, since every listed page changed today (cache-bust and icon aria-hidden)
- Re-verified: the :focus-within rule is present once in main.css, all 303 inline SVGs now carry aria-hidden, each BlogPosting description matches its post's meta description, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261217a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-16
- No-JavaScript visibility: `assets/css/main.css` now renders `.reveal` content visible under `@media (scripting: none)`, mirroring the reduced-motion rule. The reveal classes start at opacity 0 and only `main.js` adds `.in`, so with scripting disabled the 136 reveal elements across the 16 pages stayed invisible. Cache-bust bumped to `20261216a` across all 48 references and the README version note updated (commit c9a68ea)
- Post sections in structured data: all 7 posts now carry `articleSection` in their BlogPosting JSON-LD, reusing the section each post already declares in its `article:section` Open Graph meta and visible label; the structured data search engines read previously carried no section (commit dfcb456)
- Author meta: all 16 content pages now carry `<meta name="author" content="Saurav Shrestha">`; every page already declared description, Open Graph and Twitter meta and the posts carry a visible byline and Person JSON-LD, but no page carried the standard author meta scrapers and reader tools read (commit c3c79ed)
- sitemap.xml: all 15 lastmods moved to 2026-12-16, since every listed page changed today (cache-bust and author meta)
- Re-verified: the scripting:none rule is present once in main.css, articleSection matches article:section on all 7 posts, author meta present on all 16 content pages, all 22 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261216a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-15
- Theme flash fix: all 16 content pages now apply the saved theme before first paint via a small inline script after the theme-color meta (sets data-theme/data-anime and the theme-color before the stylesheet, mirroring initTheme in main.js). Every page hardcoded data-theme="light" and main.js only runs at the end of body, so dark/anime visitors and prefers-color-scheme: dark visitors flashed the light theme on every load (commit 7358462)
- Nav a11y: the active Blog nav item on all 7 posts is now aria-current="true" instead of "page" - on a post the Blog index is the current section, not the current page; the 6 section pages keep aria-current="page" on their own nav item (commit b895cac)
- Breadcrumbs: all 7 posts now carry BreadcrumbList JSON-LD (Home > Blog > post, reusing each post's headline and canonical URL); they had BlogPosting schema but no structured trail back to the blog index (commit 07d60dd)
- sitemap.xml: all 15 lastmods moved to 2026-12-15, since every listed page changed today (theme init script)
- Re-verified: the inline theme script is present once on all 16 content pages before the main.css link and passes node --check plus stubbed logic tests (saved dark/anime/light, prefers-dark fallback, bleach sub-mode mapping to jjk), aria-current="page" remains only on the 6 section pages, all 22 JSON-LD blocks parse (15 before + 7 breadcrumbs), sitemap XML parses, all 48 cache-busting references still share v=20261214a (no CSS/JS file changed today, so no bump), and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-14
- Toggle buttons: the theme and anime-mode toggle buttons now carry `type="button"` on all 15 pages that have them (30 buttons; the anime sub-mode tabs got it on 2026-12-12, but these toggles still defaulted to submit semantics). No button on the site is left without an explicit type (commit d6c22df)
- Open Graph locale: all 16 content pages now declare `og:locale` `en_US`, and `404.html` also gained the `og:site_name` every other page already had; no page previously declared a locale for Open Graph scrapers (commit 6107129)
- Post dates: the visible dates on `blog.html` and all 7 posts are now `<time datetime="...">` elements (14 dates), each datetime matching the datePublished already in the post's JSON-LD; the visible date was previously plain text with no machine-readable value (commit baac3ba)
- Keyboard focus: `assets/css/main.css` now gives links and buttons a designed `:focus-visible` outline in the theme accent colour (only the skip link and nav tooltips had a designed focus state; everything else fell back to the browser default, and form fields keep their existing border + ring treatment). Cache-bust bumped to `20261214a` across all 48 references and the README version note updated (commit 14f1183)
- sitemap.xml: all 15 lastmods moved to 2026-12-14, since every listed page changed today
- Re-verified: og:locale and og:site_name present on all 16 content pages, no button lacks an explicit type, all 14 time datetimes match their posts' JSON-LD dates, exactly one h1 per page, all 15 JSON-LD blocks parse, sitemap XML parses, all 48 cache-busting references share `v=20261214a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-13
- 404 page bug fix: `404.html` used the `.reveal` classes, which start at opacity 0, but never loaded `assets/js/main.js`, the script that adds `.in`, so the 404 content stayed invisible for visitors without reduced-motion enabled. It now loads main.js like every other page, which also applies the saved theme there (commit bfb3656)
- og:image details: added the missing `og:image:alt`, `og:image:width` (592) and `og:image:height` (619) meta to the 13 pages that lacked them (blog, contact, projects, work, privacy, terms and all 7 posts; only home, about and 404 had them, while twitter:image:alt was already on all 16), so Open Graph scrapers get alt text and a size hint everywhere. Dimensions verified against the portrait file (commit e944b9f)
- Article meta: all 7 posts now carry `article:published_time` and `article:section`, taken from the datePublished already in each post's JSON-LD and the section label already on the page; og:type was already `article`, but article scrapers had no published date or section to read (commit a34bd74)
- Skip link: all 16 content pages now start with a skip-to-content link and `<main id="main" tabindex="-1">`, styled in `assets/css/main.css` and visible on focus, so keyboard users no longer tab through the pill nav, theme toggle and anime controls before reaching the content. Cache-bust bumped to `20261213a` across all 48 references (the 404 page now has 3 like the rest) and the README version note updated (commit fea4192)
- sitemap.xml: all 15 lastmods moved to 2026-12-13, since every listed page changed today (commit f9eeb86)
- Re-verified: og:image alt and dimensions, twitter:image and apple-touch-icon present on all 16 content pages, article meta present on all 7 posts with dates matching their JSON-LD, skip link and main target present on all 16 pages, all 48 cache-busting references share `v=20261213a`, sitemap XML parses, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-12
- twitter:image: added the missing `twitter:image` + `twitter:image:alt` meta to the 13 pages that lacked it (blog, contact, projects, work, privacy, terms and all 7 posts; only home, about and 404 had it, while og:image was already on every page), so X/Twitter cards render the portrait everywhere (commit f981552)
- apple-touch-icon: all 16 content pages now link `assets/img/apple-touch-icon.png` (180x180, verified) — the file sat in `assets/img/` unreferenced, so iOS home-screen saves fell back to a page screenshot (commit 7bfda03)
- Anime sub-tabs: the One Piece / Jujutsu Kaisen toggle buttons now carry `type="button"` and `aria-pressed`, synced in `syncSubUI()` in `assets/js/main.js`; the selected sub-mode was previously visual-only via the `is-active` class. Cache-bust bumped to `20261212a` across all 47 references in the 16 content pages and the README version note updated; `node --check` passes on main.js (commit 758e8a0)
- sitemap.xml: all 15 lastmods moved to 2026-12-12, since every listed page changed today (commit 8ef0434)
- Re-verified: twitter:image and apple-touch-icon now present on all 16 content pages, all 47 cache-busting references share `v=20261212a`, and the showcase ban holds (no calculator projects in any HTML page or post)

## 2026-12-11
- sitemap.xml: all 15 lastmods moved to 2026-12-10 (commit d8ca88b) — every page changed on 2026-12-10 by the cache-bust bump to 20261210a (commit b61c663) but no lastmod was moved that day, so all 15 entries were stale against their pages' last commit dates; the repo rule that every lastmod matches its page's last commit date holds again
- llms.txt: the Work entry now notes the three Whop digital products listed on work.html (Faceless YouTube Starter Kit, AI Automation Starter Pack, 48 Laws Power Pack, $6.99 each, commit 91cb6dc) — the AI-crawler summary listed the page but not the Digital products section added 2026-12-04
- README: outbound-link verification date moved to 2026-12-11 (commit c3e992e) — all 7 live-site links on projects.html re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link; the 3 Whop product links on work.html verified HTTP 200 again
- Found, not changed: https://www.saurabshrestha.com.np/ still does not resolve from this machine (curl returns 000), while the apex returns HTTP 200 and serves the current cache-bust version (v=20261210a); a bogus URL still returns HTTP 404. The www issue is a DNS/certificate matter, not a repo change
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs and every lastmod now matches its page's last commit date, `blog.html` still links all 7 posts, no internal link is broken, all 16 content pages have exactly one h1 with no skipped heading levels, all 16 page titles are 51-59 chars and meta descriptions 123-143 chars, all 47 cache-busting references still share one version (`v=20261210a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, the live site (saurabshrestha.com.np) still returns HTTP 200, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)

## 2026-12-10
- Heading hierarchy fix on `contact.html`, `projects.html` and `work.html`: card titles sat as h3 directly under the page h1 with no h2 between; they are h2 now (the three Whop cards on `work.html` stay h3 under the Digital products h2). Card/method CSS selectors extended to cover both levels so nothing renders differently; cache-bust bumped to `20261210a` in all 16 content pages (commit b61c663)
- README: current cache-bust version corrected to `20261210a`; it still said `20261006a` even though the Dec 9 portrait fix had already moved all 47 references to `20261209a` (commit 5b22453)
- `404.html`: added the missing og:type, og:image (with alt and 592x619 dimensions, verified against the portrait file) and twitter:card/image meta, matching every other page; no canonical or og:url, since a 404 URL varies (commit cd7b91e)
- Recorded late: the 2026-12-09 portrait fix (commit c6aad05, after that day's changelog entry was written) stopped the portrait photo stretching by adding `height: auto` to the global img rule and the anime portrait rules, with the cache-bust bump to `20261209a`
- Re-verified: all 16 content pages now have exactly one h1 and no skipped heading levels, no internal link is broken, all JSON-LD blocks parse, all 47 cache-busting references share `v=20261210a`, and the showcase ban holds (no calculator projects on any page or post; the flagship $24 Whop guide stays off `work.html`)

## 2026-12-09
- SEO identity update for the "Saurab Shrestha" name search: homepage and About titles/descriptions now carry both Saurav Shrestha and Saurab Shrestha, the homepage hero states the alternate spelling in visible copy, About links that exact spelling back home, and Person/ProfilePage/WebSite structured data now uses one shared @id with current GitHub, LinkedIn, Instagram and YouTube sameAs profiles (replacing the stale FinanceUnfilteredeee handle). Blog and post author/publisher references point to the same Person @id; profile links carry rel="me"; portrait preload/dimensions fixed for LCP/CLS; sitemap lastmod for home and About moved to 2026-12-09. HTML-only change, no CSS/JS touched, no cache-bust bump needed
- contact.html: added autocomplete hints (name, email) to the contact form fields so browsers can autofill them (commit 93f7e32); HTML-only change, no CSS/JS touched, no cache-bust bump needed
- sitemap.xml: lastmod for contact.html moved 2026-11-09 to 2026-12-09, matching its last commit date after 93f7e32 (commit cb5ebef)
- README: outbound-link verification date moved to 2026-12-09 (all 7 live-site links on projects.html re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests again, a bot block, not a dead link); the 3 Whop product links on work.html verified HTTP 200 again (commit 8c7dc03)
- Correction: the 2026-12-08 entry below claimed ToolNest's live site had partly caught up with its pending feature batches. That was wrong: the pending ToolNest batches are NOT live, and the live check found the old copy on /remove-duplicate-lines with no output-modes FAQ. The Dec 8 bullet is annotated accordingly; the portfolio's ToolNest card names no specific features, so no card change was needed.
- Re-verified: no internal link or anchor is broken, all JSON-LD blocks parse, every canonical URL matches its page, and the showcase ban holds (no calculator projects on any page or post; the flagship $24 Whop guide stays off work.html)

## 2026-12-08
- llms.txt: ToolNest added to Notable work (commit 1ee629b) — the AI-crawler summary listed Poem Sansar, the book marketplace and the mentoring hours but omitted the flagship product the README and `projects.html` both feature first; the live URL cited is the Vercel one (toolnest-sage.vercel.app, verified HTTP 200 today)
- README: outbound-link verification date moved to 2026-12-08 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn now answers HEAD 405 / GET 301 to automated requests, where it previously returned 999 — still a bot block/redirect, not a dead link); the 3 Whop product links on `work.html` verified HTTP 200 again and their prices re-confirmed at $6.99 USD in each page's JSON-LD
- Found, not changed: ToolNest's live site has partly caught up with the 18 pending feature batches — `/remove-duplicate-lines` now ships the output modes (case-sensitive toggle, trim, remove empty lines, Keep order / Sort A to Z / Reverse) that were absent on 2026-12-07, so at least some of the pending batches have deployed since the Dec 7 check; `/regex-tester` still has no quick-reference section. The custom domain toolnest.xyz does not resolve from this machine (curl returns 000), so the live site remains toolnest-sage.vercel.app; the portfolio's ToolNest card names no specific features, so no card change was needed. **Correction 2026-12-09: this partly-caught-up claim was wrong; the pending ToolNest batches are not live (see 2026-12-09 entry)**
- Re-verified: the live site serves the 2026-12-07 Whop price tags (3 occurrences of 6.99 on live `work.html`); the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs and every lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (`v=20261006a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, the live site (saurabshrestha.com.np) still returns HTTP 200, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)

## 2026-12-07
- work.html: each of the three Whop product cards now shows its price ("$6.99 · one-time", commit 1c30830) — the price was confirmed live on all 3 Whop product pages today (JSON-LD Product.offers: 6.99 USD, InStock) and the card copy was checked against the Whop descriptions (10 script outlines / 14-day plan, 30 prompts / 10 workflows / 7-day plan, 48 laws / 48-day plan all match). HTML-only change using the existing `.tag` styling, so no CSS/JS touched and no cache-bust bump needed; the flagship $24 guide stays off the page, as ordered
- sitemap.xml: lastmod for `work.html` moved 2026-12-04 to 2026-12-07, matching its last commit date after 1c30830 (commit ac116ca)
- README: outbound-link verification date moved to 2026-12-07 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link); the 3 Whop product links on `work.html` verified HTTP 200 again
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs and every lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, no internal link or anchor is broken (the only "missing" target in a naive scan is `/` on `404.html`, which is the site root), all 16 content pages' titles are 52-59 chars and meta descriptions 107-143 chars, all 47 cache-busting references still share one version (`v=20261006a`), the footer year is set dynamically from `main.js`, the live site (saurabshrestha.com.np) still returns HTTP 200, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)

## 2026-12-06
- README: outbound-link verification date moved to 2026-12-06 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link); the 3 Whop product links on `work.html` verified HTTP 200 again
- Confirmed: the 2026-12-04 React fix (Poem Sansar is Laravel, not React — commit 12559e6) is already recorded in the 2026-12-05 entry above, so no separate entry was needed; no "taught me React" claim remains anywhere in the repo (no matches for "taught"/"learnt" in the react-beginners post or `blog.html`)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs and every lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 16 content pages' titles are 52-59 chars and meta descriptions 107-143 chars, og/twitter titles and descriptions still match their meta tags on every page (404 included), all 47 cache-busting references still share one version (`v=20261006a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, the live site (saurabshrestha.com.np) still returns HTTP 200 and a bogus URL still returns HTTP 404, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)

## 2026-12-05
- posts/react-beginners-poetry-platform.html: decoupled from the false "Poem Sansar taught me React" claim (commit 12559e6, landed after the 2026-12-04 entry was written) — the post now frames itself as a React tutorial building a poetry platform as a learning project, and the blog.html blurb was fixed the same way. This resolves the 2026-12-04 entry's "Flagged, not changed" line below, which is now marked resolved
- sitemap.xml: lastmod for `blog.html` and `posts/react-beginners-poetry-platform.html` moved 2026-11-08 / 2026-11-09 to 2026-12-04, matching their last commit dates after 12559e6 — every sitemap lastmod matches its page's last commit date again
- README: outbound-link verification date moved to 2026-12-05 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link); the 3 Whop product links on `work.html` verified HTTP 200 for the first time; the Digital products section on `work.html` is now documented in the README
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs, `blog.html` still links all 7 posts, no internal link or anchor is broken (all `href`/`src` targets resolve to files in the repo; `404.html` uses root-absolute paths, which serve correctly live), all 47 cache-busting references still share one version (`v=20261006a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, the live site (saurabshrestha.com.np) still returns HTTP 200, a bogus URL still returns the branded 404 page with its CSS loading, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)

## 2026-12-04
- work.html: added a Digital products section after the project cards with
  three Whop product cards (Faceless YouTube Starter Kit, AI Automation
  Starter Pack, 48 Laws Power Pack), each linking to its Whop page
- work.html: description now mentions the digital products on Whop
- No cache-bust bump: HTML-only change, no CSS/JS touched, all 47
  references stay at ?v=20261006a
- Fixed Poem Sansar project tags on `index.html` and `work.html`: they read React.js/JavaScript, but Poem Sansar is KavyaSetu, Laravel 12 + Blade from its first commit (laravel/framework in composer.json, 10 Blade views, no React code ever) — the same React error Saurav corrected on his CV on 2026-12-03. Tags now read Laravel/Blade, matching the KavyaSetu card on `work.html` (PHP/Laravel); sitemap lastmod bumped to 2026-12-04 for both changed pages
- Flagged, not changed: the `react-beginners-poetry-platform.html` post still opens "The project that taught me React was Poem Sansar" — that framing line contradicts the Laravel history above, but it is Saurav's own story, so it stays until he says how to reframe it. **Resolved 2026-12-04 by commit 12559e6 (see 2026-12-05 entry): the post was decoupled from the Poem Sansar claim and now frames itself as a React tutorial building a poetry platform as a learning project**
- README: outbound-link verification date moved to 2026-12-04 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (`v=20261006a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, the live site (saurabshrestha.com.np) still returns HTTP 200, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)
- Note: ToolNest's 10 feature batches built since Nov 25 are committed and pushed but NOT yet live, so the portfolio's ToolNest card (which names no specific features) is unchanged; no user-facing portfolio change was needed today

## 2026-12-03
- README: outbound-link verification date moved to 2026-12-03 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (`v=20261006a`), `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, all 16 content pages' meta descriptions stay within 145 characters, all 16 page titles are 50-60 chars, og/twitter titles and descriptions still match their meta tags on every page, no internal link is broken, the live site (saurabshrestha.com.np) still returns HTTP 200, and the showcase ban holds (no calculator projects on any page or post; the names appear only in this changelog's history of their removal)
- Note: ToolNest's 10 feature batches built since Nov 25 are committed and pushed but NOT yet live, so the portfolio's ToolNest card (which names no specific features) is unchanged; no user-facing portfolio change was needed today

## 2026-11-25
- README: outbound-link verification date moved to 2026-11-25 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`, plus `Image.jpeg` at the `assets/` root); the sitemap still lists 15 URLs, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (`v=20261006a`), and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-23
- README: outbound-link verification date moved to 2026-11-23 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`); the sitemap still lists 15 URLs, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-20
- README: outbound-link verification date moved to 2026-11-20 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`); the sitemap still lists 15 URLs, all resolving to files in the repo, and `llms.txt` still lists the same 15 pages plus the 2 checklist PDFs; `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, and all 47 cache-busting references still share one version (`v=20261006a`)

## 2026-11-19
- README: outbound-link verification date moved to 2026-11-19 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- Re-verified: the repo still tracks 52 files (17 HTML: 10 at root + 7 in `posts/`), the 7 posts still split 3 `spring-boot-*`, 2 `react-*`, 1 `java-mysql-*`, 1 `esp32-*`; `assets/` still holds 26 files (2 CSS, 1 JS, 22 in `img/`); the sitemap still lists 15 URLs, `robots.txt` still welcomes the same 9 named AI crawlers on top of the wildcard allow, and all 47 cache-busting references still share one version (`v=20261006a`)

## 2026-11-18
- README: outbound-link verification date moved to 2026-11-18 (all 7 live-site links on `projects.html` re-checked today, all HTTP 200; GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link)
- README: corrected the `assets/` breakdown — `favicon.ico` lives in `assets/img/`, so `img/` holds 20 JPG + 1 PNG + the favicon (22 files); total stays 26 files

## 2026-11-17
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (GitHub and Instagram profile links also 200; LinkedIn returns 999 to automated requests, a bot block, not a dead link); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, no internal link is broken, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), the footer year is set dynamically from `main.js`, and the showcase ban holds (no calculator projects in any page or post). No site changes were needed today

## 2026-11-16
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (verification date in the README moved to 2026-11-16); the GitHub and Instagram profile links on the same page also returned HTTP 200 (LinkedIn returns 999 to automated requests, a bot block, not a dead link); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, every sitemap lastmod still matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), and the showcase ban holds (no calculator projects in any page or post)


## 2026-11-15
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (verification date in the README moved to 2026-11-15); the GitHub and Instagram profile links on the same page also returned HTTP 200 (LinkedIn returns 999 to automated requests, a bot block, not a dead link); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, no internal link is broken, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), and the showcase ban holds (no calculator projects in any page or post)


## 2026-11-14
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (verification date in the README moved to 2026-11-14); the GitHub and Instagram profile links on the same page also returned HTTP 200 (LinkedIn returns 999 to automated requests, a bot block, not a dead link); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, og/twitter titles and descriptions now match their meta tags on every content page (the 404 meta description is 130 chars), no internal link is broken, every sitemap lastmod matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), and the showcase ban holds (no calculator projects in any page or post)



## 2026-11-13
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (verification date in the README moved to 2026-11-13); the GitHub and Instagram profile links on the same page also returned HTTP 200 (LinkedIn returns 999 to automated requests, a bot block, not a dead link); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, og/twitter titles and descriptions now match their meta tags on every content page (the 404 meta description is 130 chars), no internal link is broken, every sitemap lastmod matches its page's last commit date, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-12
- SEO: `404.html` title lengthened to 53 chars (was 32, below the 50-60 char rule) and og:title, og:description, twitter:title and twitter:description added, matching the page title and meta description (130 chars) like every other page; the Google Search Console verification file is intentionally left without meta tags
- Re-verified: all 7 outbound live-site links on `projects.html` still return HTTP 200 (verification date in the README moved to 2026-11-12); all 16 content pages' meta descriptions stay within 145 characters (longest 143), all 16 page titles are 50-60 chars, og/twitter titles and descriptions now match their meta tags on every content page, the sitemap still lists 15 URLs, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-11
- SEO: the last five posts whose og/twitter descriptions still differed from their meta descriptions are now aligned — ESP32 home automation, CORS errors, JWT authentication, MySQL connection errors, and REST API best practices — and about.html's twitter:title now matches its page title (it still carried the older 'Full Stack Developer' variant); sitemap lastmod bumped to 2026-11-11 for all six changed pages
- Re-verified: all 16 meta descriptions stay within 145 characters (longest 143), all 16 page titles are 52-59 chars, og/twitter titles and descriptions now match their meta tags on every page, the sitemap still lists 15 URLs, `blog.html` still links all 7 posts, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files (17 HTML), all 7 outbound live-site links on `projects.html` still return HTTP 200, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-10
- SEO: lengthened the last four short page titles to 50-60 chars per the title rule — Privacy (46 to 53), Terms (48 to 55), and the ESP32 home automation (48 to 53) and Spring Boot REST API best practices (48 to 53) posts — `<title>`, og:title and twitter:title updated together; sitemap lastmod bumped to 2026-11-10 for Privacy, Terms and about.html
- SEO: og:description and twitter:description on about.html now match its meta description (115 chars); the social tags still carried the longer '(also spelled Saurab Shrestha)' variant
- Re-verified: sitemap still lists 15 URLs, `blog.html` still links all 7 posts, all 16 meta descriptions stay within 145 characters, all 47 cache-busting references still share one version (v=20261006a), the repo still tracks 52 files, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-09
- sitemap.xml: `blog.html` lastmod refreshed to 2026-11-08 — the page gained the Free downloads section that day but still showed 2026-10-23
- SEO: og:description and twitter:description on projects, contact, and the java-mysql and react-beginners posts now match their meta descriptions (138-143 chars); the social tags still carried the longer 150-154 char variants
- SEO: lengthened the six shortest page titles to 50-60 chars per the title rule — index (47 to 57), work (33 to 55), projects (39 to 58), contact (41 to 55), and the java-mysql (44 to 55) and react-beginners (47 to 55) posts — `<title>`, og:title and twitter:title updated together
- Re-verified: sitemap still lists 15 URLs, `blog.html` still links all 7 posts, all 16 meta descriptions stay within 145 characters, all 47 cache-busting references still share one version (v=20261006a), and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-08
- README: assets breakdown corrected (22 images include `Image.jpeg`; the 26 files also hold 1 favicon, previously unmentioned), and all 7 outbound live-site links on `projects.html` verified returning HTTP 200
- blog.html: the two free checklist PDFs are now linked from a Free downloads section; they were advertised in the README and `llms.txt` but reachable from no page
- Re-verified: sitemap still lists 15 URLs, `blog.html` still links all 7 posts, meta descriptions on all 16 pages stay within 145 characters, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-07
- README: sitemap audited — all 15 sitemap URLs resolve to files in the repo, and `blog.html` links all 7 posts, counted from `sitemap.xml` and `blog.html`
- README: `robots.txt` now states the 9 named AI crawlers it welcomes (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, anthropic-ai, Google-Extended, Applebot-Extended, Bytespider, Amazonbot) on top of the wildcard allow, counted from `robots.txt`
- Re-verified: the repo still tracks 52 files, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-06
- README: structure section now states the repo total of 52 tracked files (largest group `assets/img/` with 22 images), counted with `git ls-files`
- Re-verified: sitemap.xml still lists 15 URLs, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-05
- README: structure section now states the repo-root file total of 19 files (10 HTML + README, CHANGELOG, CNAME, ads.txt, robots.txt, sitemap.xml, llms.txt, 2 PDFs), counted from the repo root
- Re-verified: sitemap.xml still lists 15 URLs, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-04
- README: structure section now states the repo total of 17 HTML files (10 root + 7 posts), counted from the repo root and `posts/`
- Re-verified: sitemap.xml still lists 15 URLs, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-03
- README: Deploying section now states the current cache-busting version (20261006a), used by all 9 root content pages and all 7 posts, counted from the repo root and posts/
- Re-verified: sitemap.xml still lists 15 URLs, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-02
- README: structure section now states the 10 root HTML pages (8 content pages + 404 + Search Console verification file), counted from the repo root
- Re-verified: blog list still matches all 7 files in posts/, and the showcase ban holds (no calculator projects in any page or post)

## 2026-11-01
- README: features now state the blog breakdown (7 posts: 3 spring-boot-*, 2 react-*, 1 java-mysql-*, 1 esp32-*), counted from posts/
- Re-verified: sitemap.xml still lists 15 URLs (8 pages + 7 posts), and the showcase ban holds (no calculator projects in any page or post)

## 2026-10-31
- README: structure table now states the assets/ breakdown (26 files: 2 CSS, 1 JS, 22 images, plus Image.jpeg), counted from assets/
- Re-verified the showcase ban: no calculator projects in any page or post

## 2026-10-30
- README: SEO bullet now states the sitemap size (15 URLs: 8 pages + 7 posts), counted from sitemap.xml
- Re-verified the showcase ban: no calculator projects in any page or post; all 47 cache-busting references still share one version (v=20261006a); blog list still matches all 7 files in posts/

## 2026-10-29
- README: structure table now names the custom domain from CNAME (saurabshrestha.com.np) instead of the generic "Custom domain"
- Re-verified the showcase ban: no calculator projects in any page or post; all 47 cache-busting references still share one version (v=20261006a); blog list still matches all 7 files in posts/

## 2026-10-28
- README: cache-busting note clarified - the version letter goes in every content HTML file; the Search Console verification file carries no assets and has none
- Re-verified the showcase ban: no calculator projects in any page or post; blog list still matches all 7 files in posts/

## 2026-10-27
- README: Features now names ToolNest as the featured project, matching the 2026-10-24 site change that put its card first on the Projects page
- Re-verified the showcase ban: no calculator projects in any page or post; blog list still matches all 7 files in posts/; llms.txt lists all 7 posts

## 2026-10-26
- README: added the missing structure-table rows for `privacy.html`, `terms.html` (both in the sitemap) and `ads.txt` — previously only the SEO trio was listed
- Re-verified the showcase ban: no calculator projects (TakeHomeCalc, ArthaCalc, AbroadCalc) in any page or post; ToolNest remains the featured project card

## 2026-10-25
- Fixed stale sitemap lastmod dates: all 14 pages except projects.html were edited on 2026-10-23 by the dead-link fix but still showed older dates; they now read 2026-10-23 (projects.html stays 2026-10-24)
- Re-verified internal links across all pages and posts: no broken local hrefs or asset references; the earlier link-check misses were query-string and root-absolute false positives

## 2026-10-24
- Featured ToolNest (toolnest-sage.vercel.app) as the first card on the Projects page — the portfolio now reflects Saurav's current flagship product; tagged "Live on Vercel" and "Open source" (github.com/saurav73/ToolNest)
- Re-verified the showcase ban: still no calculator projects (TakeHomeCalc, ArthaCalc, AbroadCalc) anywhere on the site; blog list matches posts/; footer year remains JS-driven; sitemap unchanged (404.html and GSC verification file correctly excluded)

## 2026-10-23
- Fixed dead LinkedIn and Instagram buttons: every page's navbar social group and the contact page's social row linked them to `href="#"` — they now point to the real profiles (same URLs as the GitHub profile's Connect section) and open in a new tab
- README: added the branded `404.html` (shipped 2026-10-21) to the project-structure table
- Re-verified the showcase ban: no calculator projects (TakeHomeCalc, ArthaCalc, AbroadCalc) in projects.html, work.html, or anywhere else; sitemap URLs all resolve to real files

## 2026-10-22
- Lengthened the privacy.html and terms.html `<title>` tags to 48/50 chars ("...for Saurav Shrestha's Portfolio") to meet the 50-60 char SEO title rule
- Re-verified the showcase ban: no calculator projects (TakeHomeCalc, ArthaCalc, AbroadCalc) in projects.html, work.html, or anywhere else

## 2026-10-21

- UX: added a branded 404.html so mistyped or dead links land on a styled
  page (reuses the site theme, root-absolute asset paths, noindex) instead of
  GitHub Pages' default error page; links visitors back to home, work, blog
  and contact
- Verified showcase ban still clean: no TakeHomeCalc/ArthaCalc/AbroadCalc
  references anywhere on projects.html, work.html, index.html, or about.html

## 2026-10-20

- SEO hygiene: trimmed the about.html `<title>` (and matching og:title) from 63
  to 52 chars per the 50-60 char rule; bumped the about.html sitemap lastmod to
  2026-10-20
- Verified showcase ban still clean: no TakeHomeCalc/ArthaCalc/AbroadCalc
  references anywhere on projects.html, work.html, index.html, or about.html

## 2026-10-19

- SEO hygiene: trimmed meta descriptions to at or under 145 chars on the three
  remaining blog posts that exceeded it (spring-boot-rest-api-best-practices,
  react-spring-boot-cors-errors, spring-boot-jwt-authentication-react)
- sitemap.xml: bumped lastmod to 2026-10-19 for the three posts whose meta
  descriptions were trimmed

## 2026-10-18

- SEO hygiene: trimmed meta descriptions to at or under 145 chars on about,
  contact, projects, and four blog posts (about, contact, esp32-home-automation,
  java-mysql-book-marketplace, react-beginners-poetry-platform,
  spring-boot-mysql-connection-errors)
- sitemap.xml: set work.html and projects.html lastmod to 2026-10-16,
  matching the day the calculator cards were removed from those pages

## 2026-10-16

- llms.txt: added the two free downloadable checklists
  (`5-money-traps-checklist.pdf`, `thumbnail-checklist.pdf`) to the site map
- assets/js/main.js: header docblock now documents the localStorage keys
  (`ss-theme`, `ss-anime-sub-v2`) and the theme behavior contract
- projects.html, work.html: removed the calculator project cards
  (TakeHomeCalc, ArthaCalc, AbroadCalc) per the showcase policy —
  calculator projects are never presented on this portfolio
- README.md: structure table now lists this changelog
- Started this changelog

## 2026-10-14

- README structure table: documented the freebie PDFs and the Google Search
  Console ownership verification file
- llms.txt: added the four missing blog posts to the site map
- sitemap.xml: fixed the contact.html lastmod date (page changed 2026-10-12
  by the place-name fix)

## 2026-10-12

- Fixed place-name spelling site-wide: Bungmati to Bungamati
- sitemap.xml: lastmod dates refreshed to the actual page change dates
- Bumped stale cache-bust versions for anime.css and main.js to ?v=20261006a

## 2026-10-09

- privacy.html: added Google's "how Google uses data from partner sites"
  link (AdSense policy requirement)

## 2026-10-08

- README.md: full rewrite covering the live site, features, project
  structure, and deploy notes

## 2026-10-06

- Added the thumbnail checklist freebie PDF
- Installed Google Analytics 4 on all pages; disclosed in the privacy policy
- Removed all em dashes site-wide (152 occurrences across 34 files)
- GEO upgrade: key-takeaway boxes on tutorials, entity sameAs links,
  llms.txt refresh
- Added Privacy Policy and Terms of Service pages
- Added three problem-solving tutorials: React+Spring CORS, JWT auth,
  MySQL connection errors

## 2026-10-05

- Added the 5 Money Traps Checklist freebie PDF

## 2026-10-04

- robots.txt: explicitly welcome AI crawlers (GPTBot, ClaudeBot, and others)
- SEO: robots meta tags on all pages; Expertise section on the homepage
- Homepage title retargeted: "Full Stack Developer in Nepal"
- Repositioned the portfolio to rank for "Full Stack Developer"
