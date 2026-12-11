# Vehicle detail page design brief

## Purpose and audience

A prospective buyer lands on a single unit from the showroom, the journal, a
shared WhatsApp link, or a Google result. The page has one job: turn interest
into a confident showroom visit or WhatsApp reservation. The buyer needs to
verify the car, understand the delivered price, and see exactly what happens
next.

Reference surface: `https://alberka.co.ke/#car-2019-toyota-noah-si-wxb`.

## Direction

Quiet white gallery wall, one confident dark reserve card, real photographs.
The five-photo mosaic is the first impression and should read at page scale
(1440px max width, 8px gutters, rounded tiles). Beneath it, the page should read
like an import dossier, not a spec dump:

- A short provenance headline with four proof points set as a quiet hairline
  list (no icon-card grid).
- One bordered specification matrix instead of six floating cards.
- The reserve card carries price, honest grade/auction provenance, a softened
  segmented summary, and the single red action.
- The showroom section should feel like a place: map first, address second,
  two clear visit actions.
- Similar units close the page on the same card vocabulary as the fleet.

Keep the existing Alberka/Airbnb tokens: `#222222` text, `#6a6a6a` secondary,
`#ebebeb` hairlines, `#f7f7f7` surfaces, 12–16px radii, Rausch-family red
`#DC2626` for the one primary action only.

## Content integrity

- Never invent an auction grade, auction hall, drivetrain, or inspection
  result. If the CMS says `Not supplied`, show an honest quiet label or omit
  the row.
- Opening hours must match the canonical site hours: Mon–Sat 8:00–18:00,
  Sunday by appointment. The open/closed chip must be computed for
  Africa/Nairobi, not hardcoded.
- Do not add new phone numbers, ratings, review counts, or showroom claims.

## Constraints and checks

- Keep the existing gallery, lightbox, auction-sheet modal, share/save,
  favourites, test-drive, WhatsApp, and similar-vehicle behaviours.
- Targets: 1440x1000 desktop and 390x844 mobile.
- No horizontal overflow at either target.
- Visible keyboard focus on every interactive control.
- Use existing React, Tailwind v4 tokens and repos assets; no new dependency.
- Respect `prefers-reduced-motion` (existing global guard).

## ECC evaluation loop

Run no more than three generator/evaluator cycles; pass at weighted 7.5/10.
Stop after the third cycle and report any remaining gap.
