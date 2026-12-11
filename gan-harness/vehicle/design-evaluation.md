# Vehicle detail page — design evaluation

Reference: `https://alberka.co.ke/#car-2019-toyota-noah-si-wxb`
Targets: 1440×1000 and 390×844, Chromium, live build.
Evidence: `gan-harness/vehicle/evidence/before-vehicle-*` and
`after-vehicle-*`.

Scoring uses `eval-rubric.md`: Design Quality 0.35, Originality 0.30,
Craft 0.25, Functionality 0.10. Pass threshold 7.5.

## Before (baseline capture, 13:14)

| Category | Score | Evidence |
| --- | --- | --- |
| Design Quality | 6.0 | Main section capped at 1280px inside a 1440 viewport (80px dead gutter each side). Gallery 1216×460 with square corners; the page reads narrower than the rest of the site. Six separate spec cards and four icon-card proof rows add visual noise, so the eye has no single hierarchy after the gallery. |
| Originality | 6.0 | The import story is present but buried under generic icon cards. The reserve card is a standard listing sidebar and the page invents "Grade 4.5" and "USS Tokyo" for a unit whose CMS record has neither. |
| Craft | 5.5 | Share/Save are underlined text links rather than controls; gallery tiles are square while the rest of the site uses 12–14px radii; "Open now" is hardcoded; hours conflict with the canonical footer (Sat 9:00–2:00 vs 8:00–18:00). |
| Functionality | 6.5 | Core actions work, but the open-state chip is not computed and grade/auction provenance is fabricated, which undermines the page's one job: verifying the car. |
| **Weighted** | **5.9** | 6.0·0.35 + 6.0·0.30 + 5.5·0.25 + 6.5·0.10 |

## Cycle 1 — implemented polish

**Frame and header**

- Main, showroom and similar sections widened to `max-w-[1440px]` with the
  existing 16/24/32px gutters. At 1440 the content now spans the full frame
  (left column 786px, reserve column 550px).
- H1 raised to 34px/600 with `-0.02em` tracking; metadata strip split with
  hairline separators; Share/Save converted to ghost pill buttons.
- Gallery mosaic kept at five photos but enlarged to 1376×520, 8px gutters,
  12px tile radii, dominant 684×520 hero tile. Images keep `loading="lazy"` and
  `decoding="async"` below the fold.
- Switcher trigger collapses to "Switch car" below `sm` so the breadcrumb no
  longer overflows at 390.

**Narrative column**

- Provenance header + four proof points now read as a hairline list instead of
  four icon cards.
- The six spec cards are one hairline-divided matrix (2 cols mobile, 3 cols
  desktop).
- Auction-sheet trigger is a quiet `#f7f7f7` band with one outlined action.
- Opening times and concierge sit in two calm cards; hours unified to the
  canonical Mon–Sat 8:00–18:00 / Sunday by appointment. The open/closed chip is
  computed from `Intl.DateTimeFormat` in `Africa/Nairobi` and refreshed every
  minute.

**Reserve card**

- One elevated surface (`18px` radius, soft 0/6/20 shadow, the only shadow on
  the page) with price 32px, honest grade pill ("Sheet on request" when the
  CMS has no grade), softened two-row summary, one red WhatsApp action, one
  outlined test-drive action, and quiet share/print links.

**Showroom and similar**

- Showroom band uses a map-first 5/7 split with a Ganjoni overlay chip, canonical
  hours + computed chip, and two visit actions.
- Similar vehicles keep the fleet card vocabulary at 1440.

**Content integrity**

- `src/services/payloadApi.ts` no longer defaults missing grades to `4.5`/`A`;
  placeholder strings normalize to empty. `suppliedValue()` in `src/lib/utils.ts`
  is now the single guard, used by the detail page, fleet cards, search,
  favourites, sitemap, showroom slider, trade-in and the detail modal.
- Vehicle page no longer prints "Grade 4.5", "USS Tokyo", "JEVIC certified",
  a fabricated inspector note, or "QISJ pre-shipment" unless the CMS supplies
  them. Missing fields read "Not listed" / "on request".
- Concierge labels now match their `tel:`/`wa.me` targets (showroom
  0786 000040, Japan desk 0790 890856).

## After (capture 14:05)

| Category | Score | Evidence |
| --- | --- | --- |
| Design Quality | 8.0 | `after-vehicle-1440-top.png`: 1376×520 mosaic with 8px gutters and a clear hero tile; price, grade, and both primary actions visible in the first viewport. Left column reads provenance → condition → visit; one spec matrix, no icon grid. Mobile (`after-vehicle-390-top.png`) keeps the same order with no clipped controls. |
| Originality | 8.0 | The dossier language is now carried by content rather than badges: "Auction grade on request", Japanese auction sheet band, Ganjoni handover, computed showroom state, honest empty states. The reserve card and map band feel specific to an importer, not a generic template. |
| Craft | 7.8 | Consistent 12/14/16/18px radii, `#ebebeb` hairlines, `#f7f7f7` surfaces, red only on the primary action; 0px horizontal overflow at 1440/1024/390; 2px `#222222` focus ring on every control inside `.vehicle-detail`; canonical hours; reduced-motion guard unchanged. Remaining density in the reserve card summary and 28px concierge icon buttons keep this below 8.5. |
| Functionality | 9.0 | Lightbox opens (01/16) and closes on Escape; auction modal opens with "OVERALL GRADE — Not listed"; switcher lists 36 units and navigates to `#car-2019-nissan-dayz-...`; Save toggles to "Saved"; Share reports "Link copied"; mobile dock shows name, price and "Reserve via WhatsApp" 8px above the bottom edge; 0 console errors; build passes. |
| **Weighted** | **8.1** | 8.0·0.35 + 8.0·0.30 + 7.8·0.25 + 9.0·0.10 |

## Verification

- `npx tsc --noEmit` clean.
- `npx oxlint` on touched files: no errors; only pre-existing unused-import
  and memoization warnings.
- `npm run build` succeeds.
- 1440: sections 1928 / 639 / 565px, document 3737px, `scrollWidth` 1440.
- 390: sections 2612 / 1016 / 1763px, document 6525px, `scrollWidth` 390.
- Gallery tiles 684×520 + 4×338×256 at 12px radius.
- Site sweep `#overview #inventory #blog #about #team #locations #sitemap
  #workshop`: no "Not supplied" strings, no overflow. The blog's external
  Pexels 404 is pre-existing and outside this surface.

## Remaining gaps

1. The reserve card summary (yard / status / payment) is still the densest block
   on the page; a third cycle could reduce it to two lines and move payment to a
   tooltip.
2. Concierge icon buttons are 28px, above the WCAG 2.2 24px minimum but below
   the 44px comfort target on touch.
3. The reviews header elsewhere on the site still shows "4.8 · 124 reviews on
   Google" without a verified source; unresolved from the earlier pass.

## Cycle 2 — feature iconography (About this vehicle)

The About block previously printed the CMS feature string as one comma run-on.
It now renders as an Airbnb-style amenity grid: a keyword-mapped lucide icon
plus label per feature, one hairline row per item, two columns at `sm` and one
on mobile. Prose taglines (no comma/middot list) stay as a lead paragraph, so
future CMS entries degrade gracefully. Labels remain real text; icons are
`aria-hidden`.

Evidence: `after-vehicle-1440-about.png`, `after-vehicle-390-about.png`.

- Noah: 8 rows, all with icons — sparkles (body kit), door-open (sliding doors),
  armchair (captain seats), key-round (push start), snowflake (dual-zone
  climate), circle-gauge (steering wheel), disc-3 (alloys), lightbulb (fog
  lights).
- Volvo XC40 (middot list): 5 rows, engines → cpu, audio → volume, colour →
  palette; the first name-like entry falls back to a neutral check.
- 0px overflow at 1440/390; rows 39px tall with aligned hairlines.
- Design quality 8.2, originality 8.0, craft 7.9, functionality 9.0 → **8.2**.
