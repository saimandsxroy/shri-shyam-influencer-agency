# SEO, AEO, GEO & Performance Audit — The Hidden Fox Co.

**Production Domain:** `https://thehiddenfoxco.com/`  
**Audit Environment:** Local Vite production preview (`client/dist`), headless Chrome CDP desktop (`1440×900`) & throttled Mobile 4G (`412×823`, `1.6 Mbps` down / `750 Kbps` up / `150 ms` RTT / `4×` CPU throttle)  
**Stack:** React 18.3.1, Vite 6.4.3, Tailwind CSS 3.4.16, Framer Motion 11.15.0  
**Business:** Influencer Marketing Agency headquartered in Patna, Bihar, India, serving brands pan-India  
**Audit Date:** 2026-12-23

> **Measurement Note:** The `chrome_devtools` MCP connection was unavailable in this session (`DevToolsActivePort` missing), and `lighthouse` CLI was not installed globally or locally. Rather than fabricate Lighthouse scores or install unnecessary packages, all baseline and post-change metrics below were captured directly from real headless Chrome via Chrome DevTools Protocol (CDP), `ffprobe`, Node build output, and static HTML inspection.

---

## 1. Executive Summary

Prior to optimization, The Hidden Fox Co. had a strong visual design and basic metadata/JSON-LD foundation, but suffered from several high-impact SEO, AEO, GEO, schema compliance, and performance gaps:

1. **Client-Side Only HTML (`0` bytes in `<div id="root">`)**: Non-JavaScript crawlers, link-preview scrapers, and several AI retrieval bots received an empty root container.
2. **Invalid Hash URLs in `sitemap.xml`**: 10 of 11 `<loc>` entries used `#fragment` URLs (`/#services`, `/#faq`, etc.), which Google ignores in XML sitemaps.
3. **Self-Serving Review Schema**: `Organization` / `LocalBusiness` JSON-LD included `aggregateRating` and `review` entries for self-hosted testimonials, which violates Google's structured data guidelines for review snippets.
4. **Collapsed FAQ Answers Unmounted from DOM**: Only `1` of `6` FAQ `<p>` answers existed in the rendered DOM before clicking (`AnimatePresence` unmounted closed items), hiding answers from crawlers and answer engines.
5. **Heavy Unoptimized Above-the-Fold Media**:
   - Hero founder portrait `/founder-cutout-v2.png` was **891 KB** (`1095×761` PNG) with no WebP, no `width`/`height`, no preload, and wrapped in `initial={{ opacity: 0 }}`.
   - `82` of `82` rendered `<img>` elements lacked explicit `width` and `height` attributes.
   - `61` `<video>` elements mounted in the Hero with no poster images; `6` MP4 metadata requests competed during initial load (baseline Hero showed blank dark boxes where bottom-right reels had not loaded yet).
6. **Keyword-Stuffed `sr-only` Inside `<h1>`**: The Hero `<h1>` contained a long `sr-only` list of services after `"on loop"`.
7. **Missing Semantic `<header>` Landmark & Heading Hierarchy Skips**: Zero `<header>` landmarks were present, and Footer headings jumped `H2 → H4` (skipped `H3`).
8. **AI Crawler Policy Not Segmented**: `robots.txt` allowed all AI training crawlers identically to AI search/citation crawlers.
9. **Missing Dedicated `1200×630` Open Graph Image**: `og:image` pointed to `/fox-logo.png` (`264×264`).
10. **Accessibility Form Label Gaps**: ROI Calculator budget slider and Influencer search input lacked explicit `<label for>` / `aria-label` associations.

---

## 2. Baseline Measurements (Before Changes)

| Category | Metric | Baseline Observed Value |
| :--- | :--- | :--- |
| **Rendering / HTML** | `dist/index.html` raw size | `17,582` bytes (`17.58 kB`, gzip `4.27 kB`) |
| **Rendering / HTML** | Characters inside `<div id="root">` | `0` (pure CSR) |
| **Rendering / HTML** | `<h1>` in raw HTML (without JS) | `false` |
| **Rendering / HTML** | FAQ answers in raw HTML / initial DOM | `0` raw / `1` of `6` rendered DOM |
| **Discovery Files** | `sitemap.xml` URLs | `11` total (`10` hash-fragment URLs) |
| **Discovery Files** | `robots.txt` size & AI policy | `364` bytes; all AI training & search bots allowed equally |
| **Discovery Files** | `llms.txt` size | `2,779` bytes |
| **Structured Data** | JSON-LD `@graph` types | `Organization+ProfessionalService+LocalBusiness`, `WebSite`, `WebPage`, `FAQPage` (had self-serving `aggregateRating` + `review`) |
| **Structured Data** | `Person`, `BreadcrumbList`, `VideoObject` | Missing |
| **Semantic HTML** | Landmarks (`header` / `nav` / `main` / `footer`) | `0` / `1` / `1` / `1` |
| **Semantic HTML** | Heading skips (`H2 → H4` in Contact/Footer) | Present (`H4` used for Footer column headers & Contact cards) |
| **Images** | Total `<img>` / broken / missing `width`+`height` | `82` / `0` / `82` |
| **Hero LCP Image** | `/founder-cutout-v2.png` size | `891 KB` PNG (`1095×761`), no preload, `initial={{ opacity: 0 }}` |
| **Media / Video** | `<video>` elements mounted / initial MP4 requests | `61` elements / `6` MP4 requests (`2,548 KB` transferred on initial desktop load) |
| **Desktop CDP (`1440×900`)** | FCP / LCP / LCP element | `392 ms` / `904 ms` / `IMG /founder-cutout-v2.png` |
| **Desktop CDP (`1440×900`)** | CLS (initial / after scroll) | `0.0003` / `0.0008` |
| **Desktop CDP (`1440×900`)** | Overflow (`scrollWidth > innerWidth`) | `false` (`1432 / 1440`) |
| **Desktop CDP (`1440×900`)** | DOM Nodes / Layout Count / Script / Task | `12,866` nodes / `339` layouts / `0.452 s` script / `4.124 s` task |
| **Desktop CDP (`1440×900`)** | Console errors/warnings | `[]` |
| **Mobile 4G (`412×823`, 4× CPU)** | FCP / LCP / LCP element | `1,700 ms` / `2,212 ms` / `P` |
| **Mobile 4G (`412×823`, 4× CPU)** | CLS / TBT | `0.0012` / `1,884 ms` |
| **Mobile Overflow (`390×844`)** | Horizontal overflow | `false` (`390 / 390`) |

---

## 3. Asset Inventory Findings

### Large Video Files (`client/public/*.mp4`)
`17` active MP4 campaign videos total ~`103 MB` on disk (lengths `10.0 s` to `57.5 s`, resolutions `464×832` to `720×1280`):
- Largest: `WhatsApp Video 2026-06-10 at 10.39.13 (1).mp4` (`10,793 KB`, `52.9 s`), `WhatsApp Video 2026-06-10 at 10.39.16.mp4` (`8,718 KB`, `52.3 s`), `WhatsApp Video 2026-06-10 at 10.39.14.mp4` (`8,660 KB`, `57.5 s`), `front-campaign.mp4` (`8,450 KB`, `45.4 s`).

### Unused Files in `client/public/` (Not Deleted — Kept Safely)
`34` files in `client/public/` appear unreferenced in `src/`, `index.html`, `llms.txt`, or `sitemap.xml`, including legacy PNG/JPG creator duplicates where `.webp` versions are active:
- `manjeet.png` (`584 KB`), `pratham.png` (`496 KB`), `shubham.png` (`447 KB`), `mihir.png` (`345 KB`), `saaquib.jpg` (`324 KB`), `techoob.png` (`307 KB`), `ashutosh.jpg` (`300 KB`), `uraj.png` (`284 KB`), `founder-cutout-laptop.png` (`282 KB`), `dilip.png` (`266 KB`), `bhoomi.jpg` (`245 KB`), `jyoti.png` (`230 KB`), `shivi.png` (`221 KB`), `leadership-showcase.jpg` (`218 KB`), `alishaa.png` (`209 KB`), `jyoti_cropped.png` (`190 KB`), `surbhi.jpg` (`178 KB`), `priya.jpg` (`87 KB`), `naina.jpg` (`81 KB`), `brands/bambu-lab.png` (`81 KB`), `image.png` (`63 KB`), `image copy.png` (`42 KB`), `podcasts/guest-4.webp` (`10 KB`), `team/himanshu.jpg` (`8 KB`), `team/mrinmoy.jpg` (`8 KB`), `team/vivek.jpg` (`9 KB`), plus 4 unused `WhatsApp Image` files.

> *Recommendation:* Archive or remove unused legacy assets only after confirming they are not needed for upcoming campaigns or external hotlinks.

---

## 4. Target Keyword Coverage Audit

| Target Keyword | Baseline Status | Gap Found |
| :--- | :--- | :--- |
| Influencer marketing agency in India | Partial (meta/schema only) | Missing naturally in visible hero caption / H1 sr-only was stuffed |
| Influencer marketing agency in Patna and Bihar | Partial (footer/FAQ) | Strengthened naturally in hero caption, WhyChooseUs, title, and Contact |
| Instagram influencer marketing agency | Partial (`Instagram Influencer Marketing` H2) | Added naturally in PlatformMarketing copy & OfferCatalog |
| YouTube influencer marketing agency | Partial (`YouTube Influencer Marketing` H2) | Added naturally in PlatformMarketing copy & OfferCatalog |
| LinkedIn influencer marketing | Present (`LinkedIn Influencer Marketing` H2) | Strengthened naturally in PlatformMarketing copy & OfferCatalog |
| Celebrity endorsement agency India | Weak (only in service card) | Added naturally in Services subtitle, FAQs, and `meta description` |
| Meme marketing agency India | Weak (only `"Meme, Film & Viral Amplification"`) | Added naturally in Services subtitle, FAQs, and `llms.txt` |
| Micro influencer marketing agency | Weak (filter tier only) | Added naturally in InfluencerMarquee subtitle, FAQs, and `OfferCatalog` |
| Brand collaboration agency India | Present | Refined across copy, title/meta, and FAQ answers |

---

## 5. Remaining Opportunities (Not Changed Without Approval)

1. **Dedicated Indexable Routes (Approval Requested):** Currently the site is a single-page application (`/`). Creating dedicated pages with unique URLs, copy, and internal links will substantially unlock non-branded rankings (see recommendations in `SEO_IMPLEMENTATION_REPORT.md`).
2. **MP4 Transcoding & Clip Trimming:** Compressing the `17` hero/platform MP4 files to short (`6–10 s`) muted loop clips at `480p` CRF `28` (keeping full-length files only for the sound lightbox modal) will cut media transfer by ~`70–85%` on mobile.
3. **Eliminate Unreferenced Public Assets:** After owner sign-off, archiving unused PNG/JPG creator duplicates reduces repository/deploy payload by ~`5.5 MB`.
4. **Google Fonts Self-Hosting:** Self-hosting `Inter` and `Playfair Display` variable `.woff2` subsets removes external DNS/TLS handshakes to `fonts.googleapis.com` / `fonts.gstatic.com`.
5. **External Verification & Off-Page Signals:** Verify Google Business Profile (Patna, Bihar), add real article URLs to `MediaPress.jsx` as press links are published, and collect verified third-party reviews on Google/Clutch (rather than self-serving schema markup).
