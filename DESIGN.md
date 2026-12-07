# Fysiotherapie Wilhelminapark: design record

Built from `Briefs & Context/templates/01-wellness-practice.md` + `00-foundation.md`, with the
practice's live site (https://fysiotherapiewilhelminapark.nl/, WordPress on PHP 8.0) as the fact
source. Skills: /awwwards (workflow, concept, QA), /hallmark (floor, gates, stamp),
/design-taste-frontend (deals, copy rules, photo search, gate).

## Phase 0: brief

- **Kind:** service (people are hired: a clinic). `site-kind other`, `page-type service`.
- **Subject:** a two-therapist physiotherapy practice in a brick villa at Koningslaan 61,
  Utrecht-Oost, on the edge of the Wilhelminapark.
- **Audience:** someone in pain searching on a phone ("fysio utrecht oost", "rugpijn fysio
  utrecht"), often older or injured; second: GPs/specialists and existing patients.
- **Job:** book. Primary action **Maak een afspraak** (no online booking tool known: phone, e-mail,
  call-back request). Secondary: **Bel de praktijk**.
- **Language:** Dutch first, full English mirror under `/en/`.
- **Stack:** Astro 7 static (content-only site, minimal JS, keeps the old URLs, fast on 4G).
  GSAP for the two motion moments; no Lenis (no scroll hijack on a health site), no WebGL.

### Fact sheet (from the live site, word for word where possible)

| Field | Fact | Source |
|---|---|---|
| Name | Fysiotherapie Wilhelminapark | site |
| Address | Koningslaan 61, 3583 GN Utrecht | site footer |
| Phone | 06-27593145 (listed as "Fanny") | site footer |
| E-mail | info@fysiotherapiewilhelminapark.nl | site footer |
| Hours | ma, di, wo, vr 8:00-18:00; do 8:00-21:00 | site footer |
| Direct access | yes, DTF screening, since 1 January 2006 | kosten page |
| Insurers | contracts with all insurers except Just Live | kosten page |
| Rates | fysio 50,00; manuele therapie 60,00; eerste consult 70,00 (screening/intake/onderzoek, or na verwijzing); telefonische zitting 19,50; niet nagekomen afspraak 50,00; aan huis 70,00 | kosten page (modified 2026-09-07) |
| Session | max 25 minutes; first visit / new complaint = double session | kosten page |
| Cancel | at least 24 h ahead, else charged | kosten page |
| Complaints body | Commissie WKKGZ van het KNGF, Postbus 248, 3800 AE Amersfoort, 033 467 29 00 | kosten page |
| Team | Fanny Rothstein (fysio; zwangerschap, bekken, diastase, dry needling, ZwangerFit docent and co-founder; from France, Thim van der Laan 2009-2012; BIG ja, CKR ja). Franka van der Louw (fysio + manueel therapeut; Master Manuele Therapie SOMT 2019-2022; Thim 2014-2018; dry needling; sport; KNGF/NVMT register; BIG ja) | homepage |
| Zwanger-Fit | Tuesday 19:00 in the Wilhelminapark, from 12 weeks; Wednesday 09:00 Combi Mama-Fit; theory course from 30 weeks plus partner evening; mindfulness; babymassage; zwanger-fit.nl | zwangerfit page |
| Age | "meer dan achtentwintig jaar" | homepage (unverified, year unknown) |
| Complaints | hoofdpijn, rug, nek, schouder, heup, knie, stijve gewrichten, spit/lumbago, frozen shoulder, nieuwe knie/heup, coccygodynie, draaiduizeligheid (BPPV), zwangerschapsklachten, diastase, tennisarm, verstuikte enkel, sportblessures | fysiotherapie page |
| Also | dry needling, medical taping, fysiotherapie aan huis | homepage, rates |

**Absent (never invented):** booking tool, WhatsApp number, KvK, AGB, BTW, review score/count,
GBP link status, parking and step-free access, which therapist speaks English, which photo is
whom (assumed from the 2021/2025 portraits: yellow top = Fanny, white blouse = Franka; flagged).

## Phase 1: concepts

| | A. The window (place) | B. Load and capacity (process) | C. The week (formal) |
|---|---|---|---|
| Idea | The practice is the room behind one tall window on the Koningslaan: the site opens like that window, from the sill upward | Their own method sentence "belasting en belastbaarheid": every page balances two columns | The site is the practice week: Mon to Fri columns, Thursday runs late |
| Anchor | the real photograph of Fanny and Franka in the open first-floor window of the brick villa; the sunlit room that looks onto the park | the manual-therapy page's own words | the real opening hours (Thursday until 21:00) |
| Signature | sash lift: photographs open from the sill upward; the first-visit chapters lift one over the next | a beam tips as you scroll | a live "now" line moves across the week |
| O / F / Fe / P | 4 / 5 / 5 / 1 | 3 / 3 / 4 / 4 | 3 / 3 / 4 / 3 |

**Pick A.** It is true of this building and no other, it gives the motion a verb and it puts the
two real therapists on the first screen (the brief's "one thing to remember"). Steal from C: the
hero's live card shows the real opening state of the practice today, Thursday's late evening
included. Steal from B for nothing structural; its sentence appears on the manual-therapy page.

```
Idea:        Behind the open window on the Koningslaan: two therapists you can see, book and find.
Metaphor:    a tall villa window (sill, sash, two leaves) looking onto the Wilhelminapark
Signature:   the sash lift: the hero photograph rises open from the sill on load; the first-visit
             story is four photographs, each lifting over the last (taste moment photo-chapters)
Emotion:     first 3 s: daylight, real faces, "this is where I go and who I see"
Motion verb: lift like a sash window (clip-path from the sill up, labels roll up one line)
Screenshot:  the brick facade frame with both therapists in the window, the live "open until" card
```

## Phase 2: system

**Palette** (from the logo #013E72 navy / #67963F green and from the room in the photographs):

| Role | Hex | From |
|---|---|---|
| paper (ground) | #F6F4EF | the sunlit plaster walls of the treatment room |
| paper-2 | #ECE7DD | the oak herringbone floor in shade |
| paper-3 | #DFE8EC | the pale sky-blue of the logo figure |
| ink | #0F2740 | logo navy, deepened for body text |
| ink-2 / curtain / night | #013E72 / #0F2740 | logo navy exact: buttons, the footer, the page transition |
| muted | #4C5A68 | secondary text, AA on paper |
| accent | #3D6B22 | logo green, deepened to AA; only the live-open dot and link underlines |

No brick colour in the UI: the brick lives in the photographs only (keeps clear of the
cream + serif + terracotta tell).

**Type:** Piazzolla (Google, variable, humane serif with optical sizes) for display and the
wordmark, weight 430-520; Figtree (Google, variable) for text and UI, 17-18px body. Both
self-hosted, two woff2 files, 51 KB. Display tracking -0.02 to -0.03em, leading 1.02-1.08.
Labels: Figtree, a step smaller, sentence case, never tracked caps.

**Grid:** 12 columns, 32px gap, container 1360 + 64px gutters (24 at tablet, 16 at phone).
**Shape:** one radius: 6px on photographs and controls, pills nowhere.
**Motion:** one ease (`expo.out` / `cubic-bezier(0.16,1,0.3,1)`), durations 220-1100ms. Hovers:
labels roll up one line (sash), linked photos zoom 1.025 in their frame, buttons step 1px and
press. Hero enters once. Moments: photo-chapters (home + first-visit page), picture-develops (team
photo). Nothing else moves with the scroll. Idle: the live-open dot breathes while the practice
is open (a real state, off when closed and under reduced motion).

### Composition plan (home)

```
1 HERO (split)        [h1 / one line / Maak een afspraak  Bel]  [ window photo 6 cols | live card ]
2 KLACHTEN (index)    [h2 + line ............]   two-column list of 14 complaint links, sticky photo
3 EERSTE AFSPRAAK     pinned: 4 full-width photos lifting over each other + numbered panel
4 TEAM                two big portraits, names set large, what each one treats, link to bio
5 BEHANDELINGEN       asymmetric rows: manuele therapie | zwangerschap + park photo | dry needling
6 KOSTEN              left: h2 + insurer sentence; right: the rate table (tabular figures)
7 BEZOEK              facade photo | address set large, hours table, route links
8 CLOSE + FOOTER      close-type: "Maak een afspraak" + phone set large; footer-dark
```

**Genericness test:** a generic model lands on a stock-doctor hero, three icon cards (Rug, Nek,
Knie), a testimonial slider. Changed: the hero is the real window; complaints are a typographic
index linking to real pages; no reviews (none given); the first visit is told in their own room.

## Deal record

- taste hero: `split` (text left, the window photograph right, one float card with a live fact)
- taste moments: `photo-chapters`, `picture-develops` (seed 896766c8)
- taste palette dealt `linen-harbour`; replaced by the client's own logo colours (brand rule)
- taste type dealt `red-hat`; Red Hat Display collides with Hallmark theme Furrow, so Piazzolla
  + Figtree (brief asks for "a humane serif or a soft grotesk"; both clear of the catalogue)
- chrome: nav-split, footer-dark, close-type, rhythm space, buttons solid, mark wordmark

## Decisions on conflicting rules

- design-taste rule 9 (no phone, house number, postcode, e-mail, register numbers) is overridden
  by the brief: the client's real contact details and NAP consistency are required for local SEO
  and the KvK number is legally required. Waived on the record in `.taste-skill/waivers.json`.
- Brief "one reveal moment per page at most" + taste "1-2 dealt moments": home carries the
  chapters; picture-develops sits on the team page only. Inner pages carry the hero entrance only.

## Idle state (decision)

The page is still at rest except for one honest signal: the live card's dot breathes (2.4 s) only
while the practice is actually open by Amsterdam time. Outside opening hours the dot is grey and
still, so a QA run on a Saturday reports `idleMotion: false`. That is the intended state for a
health practice: the hovers (sash roll, photo zoom, button step), the hero's sash entrance and the
pinned first-visit chapters carry the life; no decorative wobble is added to pass a check.

## Final pass (6 December 2026): the design-taste layout contract

- The homepage is built as exact screens: `header.nav` fixed, every `main > section` one screen
  (two on a phone where the content needs it) with `.wrap` its only child, content on one pair of
  column lines (left half from x 64, right half from x 732 at 1440, 24px gap).
- The close and the footer are one `footer.closing` on the sand ground, with the second facade
  photograph; the separate navy closing band is gone (the gate counted it as a third button style).
- First-visit chapters run on the kit's `photo-chapters` moment (public/assets/moments, mounted by
  `moments.js`), which already lifts each photograph from its foot: the same sash verb as the hero.
- No GSAP: the hero sash is a CSS animation, header and action bar use IntersectionObservers, the
  page transition uses the Web Animations API.
- Headings name the practice's subject or place ("Fysiotherapie bij uw klacht", "Uw eerste
  afspraak aan de Koningslaan") so the taste copy check can tell what each section is about.

## Hero change (6 December 2026, at the client's request)

The home hero is now the Wilhelminapark itself: the pond and fountain under the chestnut
(Anitha Mani, CC BY-SA 3.0, Commons, a 2560px copy of the 5184px original) full bleed behind the
whole first screen, with a navy shade that is deepest in the lower-left corner where the words
sit (tokens `--color-shade*`). Headline, lead, actions and the live opening card are set low on
columns 1 to 6 in light ink (Hallmark: a Ledge). The header is clear with light words over the
hero and takes the paper back once the page moves (only with scripting on). The window portrait
of Fanny and Franka moved to the team section, so it stays on the home page; the pregnancy card
now shows the empty treatment room, so the park photograph appears once. The sash entrance now
lifts the park photograph.

## Critic fixes (6 December 2026, after the 6.4 rescore)

- Inner heroes now come in three compositions (`PageHero` `variant`): split (complaints, topics,
  first visit, referrers, person), cover (Zwanger-Fit: the park full bleed, as home), tall
  (contact: the facade at full height, the address set as display type with the route) and a
  slot for the page's own object (costs: the full rates table; team: both portraits side by
  side, the picture-develops moment). Team sections below show each therapist at her desk.
- The closing photograph changes per page type (`closePhoto` on `Base`); the facade window is
  only the default.
- Home pairs end on one line: complaint rows share the column height, the two portraits grow to
  the foot of the window photo, costs carries its rates on the left and the room photo fills
  the right; on phones the costs section is as tall as its content.
- Hover in one voice: filled buttons take a fill rising from their foot (green on navy, paper on
  night), links keep one underline with the green line drawing over the hairline in the same
  place, complaint rows step the label right and draw a green line along their foot.
- The first-visit inline link is a 24px target; the hero's top shade is deeper behind the nav.

## Footer and photo crops (6 December 2026, at the client's request)

- Footer links: one layout block per width band at the end of `site.css`. At 1280 and up, the lead sits on columns 1–5 and the lists on 7–8, 9–10 and 11–12. Below 1280, the lead takes a full row (wordmark beside address) and the three lists take four columns each. Below 640, the lists sit two across. Links wrap instead of overflowing. At 1440, 1180, 1000, 868, 768 and 390, no cells overlap and no text overflows.
- Photo crops:
  - The window photo is centred on the open window.
  - The facade photo frames the window and the door under the arch.
  - The two portraits are cropped head and shoulders at the same scale. Franka's source file is cropped to 800×1000 to match Fanny's; the original is in `.originals/portret-franka.jpg`.
  - Above 1024px the portraits share their name and role rows (subgrid), so both photos are the same height.
- Home sections on phones grow with their content instead of being stretched to `--hm` screens.
