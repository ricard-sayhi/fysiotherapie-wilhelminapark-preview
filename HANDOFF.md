# Handoff: Fysiotherapie Wilhelminapark website

Built 5 December 2026 from `Briefs & Context/templates/01-wellness-practice.md` + `00-foundation.md`.
Stack: Astro 7 (static), GSAP, self-hosted fonts. 61 pages: 30 Dutch, 30 English, a designed 404.

```bash
cd site
npm install
npm run dev          # local development
npm run build        # static output in dist/
node scripts/render-og.mjs <dir-with-og.html> public   # regenerate the share image (optional)
```

Deploy: any static host with EU data handling. `vercel.json` holds the security headers, cache
rules and 301 redirects; on another host, port those three blocks. Do not deploy before the
blocking items below are done.

## 1. Blocking before launch

| # | Item | Where |
|---|---|---|
| 1 | **KvK number** (legally required in the footer), plus AGB code; BTW only if invoicing consumers | `src/data/site.ts` → `practice.kvk`, `practice.agb` |
| 2 | **Medical sign-off.** Every complaint page and treatment page was written from the old site's own text plus standard physiotherapy guidance (including the "see your GP first" warnings). Fanny or Franka must read and approve each one; then set `reviewedBy` per complaint | `src/data/site.ts` → `complaints`, `src/data/topics.ts` |
| 3 | **Who is who in the photographs.** Assumed from the 2021 and 2025 portraits: yellow top = Fanny Rothstein, white blouse = Franka van der Louw. Every alt text and the team pages depend on it | `src/data/site.ts` → `photoAlt`, `team[].photo` |
| 4 | **Form endpoint.** Without one, the call-back form opens the visitor's e-mail program with the request filled in (honest, but clunky). Add an EU form service or the booking tool, sign a processor agreement | `practice.formEndpoint` |
| 5 | **English-language care.** The site's English version does not claim the therapists treat in English. Confirm, then add one line per therapist (and `availableLanguage` in the schema is already `nl, en`: remove `en` if not true) | `src/layouts/Base.astro`, team data |
| 6 | **Rates and insurers for 2027.** Rates are the live site's 2026 list; "contract with all insurers except Just Live" is from the live site. Re-check in January | `rates`, `ratesYear` |

## 2. Open slots (`CLIENT:` comments in code)

- `practice.geo`: approximate coordinates for Koningslaan 61; copy the exact ones from the Google Business Profile.
- `practice.whatsapp`: empty, so no WhatsApp link shows. Set only if the practice uses WhatsApp Business on a number.
- `practice.bookingUrl`: empty. If the practice uses Intramed, FysioManager or similar online booking, set the URL and a "Plan online" button appears on the booking page.
- `practice.years` = 28 ("meer dan achtentwintig jaar" on the old homepage, year unknown). Confirm the founding year.
- Contact page: parking, bike parking, nearest bus stop and step-free access (none of these are on the old site).
- Referrers page: the secure channel for referrals (ZorgDomein, Zorgmail, Edifact).
- Complaints page: the current disputes body (geschilleninstantie) besides the KNGF scheme.
- Zwanger-Fit times (Tuesday 19:00, Wednesday 09:00) come from the old page; confirm the current season.
- Reviews: none shown, because no score or count was supplied. Connect Google or Zorgkaart Nederland reviews through an official widget, loaded only after consent, with the real average and count.
- The old homepage linked a LinkedIn profile for Ingeborg Zillikens. She is not on the new site; confirm whether she still works at the practice.

## 3. Photographs

All but one photograph are the practice's own (from the old site's October 2025 upload). Best
picks: the two therapists in the open window (team section, OG image) and the sunlit treatment room.

| Stand-in | Used on | Replace with |
|---|---|---|
| Wilhelminapark pond and fountain, Anitha Mani, CC BY-SA 3.0, Wikimedia Commons (credited in the footer) | Home hero (full bleed, 2560px copy of the Commons original), Zwanger-Fit page | A photograph of a real Zwanger-Fit class in the park (with written consent of everyone in it) |

Shot list still worth doing (brief module 8): the front door and hallway (so patients recognise
the arrival), the exercise area, a 30-60 s first-visit walkthrough, 15 s per therapist, a short
exercise demo per common complaint. Written consent from every patient on camera.

Old stock-looking group photos (`headerfoto1/2`, `slide*.jpg`) were not reused: their licence is unknown.

## 4. Old site audit (module B1)

| Component | Version seen | Status |
|---|---|---|
| PHP | 8.0.30 (`x-powered-by`) | **End of life since 26 Nov 2023** |
| WordPress core | 6.1.x (asset versions) | Far behind current; only the latest branch is fully supported |
| Theme | Jupiter 6.12.3 + WPBakery + Jupiter Donut | Old page-builder stack, heavy |
| Plugins | Contact Form 7, CF7 honeypot, Really Simple CAPTCHA, LayerSlider demo assets | Remove with the site |
| Web server | Apache behind Varnish | |
| Security headers | none (no HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy) | Fixed in `vercel.json` |
| xmlrpc.php | exposed | Redirected away in the new site |

The new site has no server-side code, no CMS login and no database, so there is nothing to patch
weekly. Keep `npm` dependencies updated monthly (`npm outdated`, `npm update`, rebuild).

**Redirect map** (in `vercel.json`): old slugs `/fysiotherapie/`, `/manuele-therapie/`,
`/kosten-fysiotherapie/`, `/zwangerfit/`, `/zwangerschapsklachten/` keep their exact URL.
`/fysiotherapie-utrecht-4/` and `/zwanger-fit/` 301 to their new homes; feeds, `wp-admin`,
`wp-content` and `xmlrpc.php` 301 to the homepage.

## 5. Compliance and tracking

- **No cookies, no trackers, no third-party requests.** That is why there is no consent banner.
  The privacy statement says so. If GA4, Google Ads, Meta Pixel, a map embed or a review widget is
  added later: add a Google-certified CMP with Consent Mode v2 first, and update the privacy
  statement. Never send the complaint or page topic as an event parameter.
- Forms ask only name, phone or e-mail, preferred time and preferred therapist. No symptoms, no
  medical history. The form and contact page tell visitors not to send medical details.
- Wkkgz complaints procedure: `/klachtenregeling/`, linked in every footer.
- Privacy statement NL + EN: `/privacy/`. Have it checked against the practice's own AVG register
  and processor list (host, e-mail, EPD supplier).
- European Accessibility Act: the practice is most likely a micro-enterprise (exempt for services);
  confirm. The site targets WCAG 2.2 AA anyway (see test results).

## 6. SEO

- Every page: unique title and description, one h1, breadcrumbs (visible + `BreadcrumbList`),
  canonical, `hreflang` nl / en / x-default pointing to the page's twin.
- `Physiotherapy` + `MedicalBusiness` JSON-LD on every page with address, hours, phone, geo;
  `Person` on therapist pages; `Service` + `MedicalWebPage` on complaint pages; `FAQPage` only on
  the costs page, where the questions are visible.
- `sitemap-index.xml` (with hreflang alternates) and `robots.txt`.
- To do by the practice/agency: claim and complete the Google Business Profile (category
  Physiotherapist), keep name/address/phone identical to the site, submit the sitemap in Search
  Console and Bing Webmaster Tools, set up a review-request routine.

## 7. Design decisions

See `DESIGN.md`: the concept ("the window on the Koningslaan"), the three concepts considered,
palette from the logo, Piazzolla + Figtree, the two motion moments, and where the three design
skills' rules conflicted with the brief and which one won.

## 8. Test results

Run on the production build, 6 December 2026.

| Check | Result |
|---|---|
| Build / `astro check` | 61 pages, 0 errors, 0 warnings |
| awwwards `audit.mjs` (40 pages crawled) | 0 FAIL, 0 WARN |
| awwwards `shoot.mjs` (9 page types + final homepage run) | 0 console errors, 0 failed requests, 0 serious axe issues, no overflow, CLS ≤ 0.001, 60 fps desktop and throttled phone, throttled-phone LCP 1.35 to 1.98 s (homepage 1.84 s), desktop LCP 0.35 s, no primary target without hover feedback. Page JS 8 KB gzipped |
| awwwards critic (fresh subagent, screenshots only) | **6.6 / 10** (Design 6.5, Usability 7, Creativity 6, Content 7; Semantics, Accessibility, WPO, Markup 8; Animations, Responsive 6). Its fixes 1 to 4, 6 and 8 to 9 were applied afterwards; it was not re-run |
| Hallmark `sloplint` render tier (15 page types) | 0 FAIL, 0 REFLEX. Waivers on record in `src/styles/site.css`: 42 (nav shape), 44c (split hero), 77 (reference sections), 83 (photo share) |
| design-taste `copy-lint` (all 60 pages) | 0 FAIL |
| design-taste `gate.mjs` | **GATE: OPEN 17, rounds used up.** All 17 are `edge-left` / `edge-right` from the layout check, which wants blocks on the container's outer lines and flags both halves of every two-column section; the consistency check passes the same split (`split-pair PASS`). 4 waivers in `.taste-skill/waivers.json` for the client's real address, postcode and phone (the brief requires them) |
| design-taste `consistency.mjs`, later quick runs | 2 `section-gaps` FAILs at 390 px: phone sections that are two screens tall now hold less copy (cut to pass Hallmark's 80-words-a-screen rule), so their gaps are uneven. The two skills pull against each other here |

What changed in the final pass (6 December): the homepage now follows design-taste's layout
contract (fixed header, every section exactly one screen, one pair of column lines, close and
footer as one `footer.closing`, phone action bar). The first-visit story runs on the kit's own
photo-chapters moment. GSAP is gone (no scroll timelines on a clinic site). Every photo frame
shows a blurred 24px copy of itself while loading. Copy was tightened on the homepage, topic
pages, first-visit page, and the privacy and complaints pages.

Not verified: how the motion feels on a real phone, VoiceOver/TalkBack by hand, and the
English copy by a native reader.
